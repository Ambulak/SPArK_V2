"use strict";

/* ============================================================
   SPArK – herní engine
   Staty: FANOUŠCI (viditelné jen na konci dne) a
   DIGITÁLNÍ STOPA (skrytá, odhalí se až v závěru).
   ============================================================ */

const PRAH_FANOUSKU = 40;   // práh pro routing dne i pro epilog
const PRAH_STOPY_DNE = 10;  // přírůstek stopy během dne (routing)
const PRAH_STOPY_CELKEM = 50; // kumulativní stopa (epilog)

const DENY = [null,
  typeof DEN1 !== "undefined" ? DEN1 : null,
  typeof DEN2 !== "undefined" ? DEN2 : null,
  typeof DEN3 !== "undefined" ? DEN3 : null,
  typeof DEN4 !== "undefined" ? DEN4 : null,
  typeof DEN5 !== "undefined" ? DEN5 : null,
  typeof DEN6 !== "undefined" ? DEN6 : null,
  typeof DEN7 !== "undefined" ? DEN7 : null
];

let stav = null;

function novyStav() {
  return {
    den: 1,
    variant: null,
    fanousci: 0,
    stopa: 0,
    fanousciDenStart: 0,
    stopaDenStart: 0,
    flags: {},
    history: [],       // { den, cas, text } pro závěrečnou timeline
    rozhodnutiIndex: 0,
    obsahStupnice: 0   // škála obsahu z R1 dne 1 (pro timing postu)
  };
}

/* ===== routing ===== */

function routuj(fanousci, prirostekStopy) {
  const velkaPopularita = fanousci >= PRAH_FANOUSKU;
  const velkaStopa = prirostekStopy >= PRAH_STOPY_DNE;
  if (velkaPopularita && velkaStopa) return "v1";
  if (velkaPopularita && !velkaStopa) return "v2";
  if (!velkaPopularita && velkaStopa) return "v3";
  return "v4";
}

function scenarDne(den) {
  if (den === 1) return DEN1;
  return DENY[den][stav.variant];
}

function viditelnaRozhodnuti(scenar) {
  return scenar.decisions.filter(function (d) {
    if (d.if && !stav.flags[d.if]) return false;
    if (d.unless && stav.flags[d.unless]) return false;
    return true;
  });
}

/* ===== DOM pomůcky ===== */

const obrazovka = document.getElementById("obrazovka");
const hlavicka = document.getElementById("hlavicka");
const linkyEl = document.getElementById("linky");
const obdobiEl = document.getElementById("obdobi");

function vykresli(text) {
  obrazovka.innerHTML = text;
  window.scrollTo(0, 0);
}

function kresliLinky() {
  let html = "";
  for (let i = 0; i < 5; i++) {
    const trida = i < stav.rozhodnutiIndex ? "linka dokoncena"
      : (i === stav.rozhodnutiIndex ? "linka aktualni" : "linka");
    html += '<div class="' + trida + '"><span></span></div>';
  }
  linkyEl.innerHTML = html;
}

function aktualniScenar() {
  return scenarDne(stav.den);
}

function aktualniRozhodnuti() {
  const listina = viditelnaRozhodnuti(aktualniScenar());
  return listina[Math.min(stav.rozhodnutiIndex, listina.length - 1)];
}

/* ===== obrazovky ===== */

function zobrazTitul() {
  hlavicka.classList.add("skryto");
  vykresli(
    '<div class="titulek">' +
    "<h1>SPArK</h1>" +
    '<div class="podtitulek">Sedm dní. Pět rozhodnutí každý den.' +
    "Sparky je mu třináct a od devíti snil, že bude influencer." +
    "Dnes zakládá svůj první účet na Instasparku.</div>" +
    '<button class="tlacitko hlavni" onclick="spustHru()">Začít</button>' +
    '<div class="upozorneni">Interaktivní příběh · cca 20 minut · jedno prožití</div>' +
    "</div>"
  );
}

function spustHru() {
  stav = novyStav();
  zobrazDen();
}

function zobrazDen() {
  const scenar = aktualniScenar();
  hlavicka.classList.remove("skryto");
  obdobiEl.textContent = "Den " + stav.den;
  stav.rozhodnutiIndex = 0;
  stav.fanousciDenStart = stav.fanousci;
  stav.stopaDenStart = stav.stopa;
  kresliLinky();

  vykresli(
    '<div class="den-nadpis">' +
    '<div class="cislo">Den ' + stav.den + "</div>" +
    "<h2>" + scenar.title + "</h2>" +
    "</div>" +
    '<div class="karta">' + scenar.intro + "</div>" +
    '<button class="tlacitko hlavni" onclick="zobrazRozhodnuti()">Pokračovat</button>'
  );
}

function zobrazRozhodnuti() {
  const d = aktualniRozhodnuti();
  kresliLinky();

  let html = "";
  if (d.time) html += '<div><span class="cas">' + d.time + "</span></div>";
  html += '<div class="karta">' + d.scene + "</div>";
  if (d.prompt) html += '<div class="prompta">' + d.prompt + "</div>";
  html += '<div class="moznosti">';
  d.options.forEach(function (o, i) {
    html += '<button class="tlacitko" onclick="vyberMoznost(' + i + ')">' + o.text + "</button>";
  });
  html += "</div>";
  vykresli(html);
}

function vyberMoznost(i) {
  const d = aktualniRozhodnuti();
  const o = d.options[i];

  // fanoušci
  stav.fanousci += (typeof o.fans === "number") ? o.fans : 0;

  // stopa – buď pevná hodnota, nebo ze škály obsahu (den 1, R2)
  let deltaStopy = 0;
  if (typeof o.trace === "number") deltaStopy = o.trace;
  else if (o.traceFrom === "obsahStupnice") deltaStopy = stav.obsahStupnice;
  stav.stopa += deltaStopy;

  // škála obsahu pro případný další decisive
  if (typeof o.scale === "number") stav.obsahStupnice = o.scale;

  // flagy
  if (o.set) stav.flags[o.set] = true;

  // historie pro závěrečnou timeline
  stav.history.push({
    den: stav.den,
    cas: d.time || "",
    text: o.text
  });

  stav.rozhodnutiIndex++;
  kresliLinky();

  const jePosledni = stav.rozhodnutiIndex >= viditelnaRozhodnuti(aktualniScenar()).length;

  vykresli(
    '<div class="karta vysledek">' + o.out + "</div>" +
    '<button class="tlacitko hlavni" onclick="' +
    (jePosledni ? "denSkoncil()" : "zobrazRozhodnuti()") +
    '">' + (jePosledni ? "Uzavřít den" : "Pokračovat") + "</button>"
  );
}

function denSkoncil() {
  const scenar = aktualniScenar();
  const prirustek = stav.fanousci - stav.fanousciDenStart;
  hlavicka.classList.add("skryto");

  vykresli(
    '<div class="den-skoncil">' +
    "<h2>Den skončil</h2>" +
    '<div class="karta" style="text-align:left">' + scenar.end + "</div>" +
    '<div class="fanousci-box">' +
    '<div class="popis">Fanoušci</div>' +
    '<div class="cislo">' + stav.fanousci + "</div>" +
    '<div class="prirustevek">' +
    (prirustek > 0 ? "+" + prirustek + " za dnešek" :
      prirustek < 0 ? prirustek + " za dnešek" : "bez změny za dnešek") +
    "</div></div>" +
    '<button class="tlacitko hlavni" onclick="pokracujVsakrovani()">' +
    (stav.den >= 7 ? "Dohrát týden" : "Pokračovat") + "</button>" +
    "</div>"
  );
}

function pokracujVsakrovani() {
  if (stav.den >= 7) {
    zobrazZaver();
    return;
  }
  // routing dalšího dne podle statistik dnešního dne
  const prirostekStopy = stav.stopa - stav.stopaDenStart;
  stav.variant = routuj(stav.fanousci, prirostekStopy);
  stav.den++;
  zobrazDen();
}

/* ===== závěr ===== */

function timelineHtml() {
  let html = '<div class="timeline">';
  let aktualniDen = 0;
  stav.history.forEach(function (h) {
    if (h.den !== aktualniDen) {
      aktualniDen = h.den;
      html += '<div class="tl-den">Den ' + h.den + "</div>";
    }
    html += '<div class="tl-polozka">' +
      (h.cas ? '<span class="tl-cas">' + h.cas + "</span>" : "") +
      h.text + "</div>";
  });
  html += "</div>";
  return html;
}

function vyberEpilog() {
  const velkaPopularita = stav.fanousci >= PRAH_FANOUSKU;
  const velkaStopa = stav.stopa >= PRAH_STOPY_CELKEM;
  if (velkaPopularita && velkaStopa) return "ZRCADLO";
  if (velkaPopularita && !velkaStopa) return "ZLATÝ ÚSVIT";
  if (!velkaPopularita && !velkaStopa) return "TICHÝ PROUD";
  return "STÁLE TAM";
}

function zobrazZaver() {
  hlavicka.classList.add("skryto");
  const Z = ZAVER;

  vykresli(
    '<div class="den-nadpis"><div class="cislo">Závěr</div><h2>Stopa</h2></div>' +
    '<div class="karta">' + Z.scena + "</div>" +
    '<button class="tlacitko hlavni" onclick="zaverTimeline()">Scrollovat timeline</button>'
  );
}

function zaverTimeline() {
  vykresli(
    '<div class="karta">' + ZAVER.timelineText + "</div>" +
    timelineHtml() +
    '<button class="tlacitko hlavni" onclick="zaverPrvni()">Pokračovat</button>'
  );
}

function zaverPrvni() {
  vykresli(
    '<div class="zprava-instaspark">' +
    '<div class="odkoho">Instaspark</div>' + ZAVER.zprava1 + "</div>" +
    '<button class="tlacitko hlavni" onclick="zaverDruha()">Pokračovat</button>'
  );
}

function zaverDruha() {
  vykresli(
    '<div class="zprava-instaspark">' +
    '<div class="odkoho">Instaspark</div>' + ZAVER.zprava2 + "</div>" +
    '<div class="karta">' + ZAVER.otazka + "</div>" +
    '<button class="tlacitko hlavni" onclick="zaverOdpoved()">Zeptat se</button>'
  );
}

function zaverOdpoved() {
  vykresli(
    '<div class="karta vysledek">' + ZAVER.odpoved + "</div>" +
    '<button class="tlacitko hlavni" onclick="zaverOdhaleni()">Podívat se na svá čísla</button>'
  );
}

function zaverOdhaleni() {
  const epilog = vyberEpilog();

  vykresli(
    '<div class="stopa-box">' +
    '<div class="sloupec fan"><div class="popis">Fanoušci</div>' +
    '<div class="hodnota">' + stav.fanousci + "</div></div>" +
    '<div class="sloupec stopa"><div class="popis">Digitální stopa</div>' +
    '<div class="hodnota">' + stav.stopa + "</div></div>" +
    "</div>" +
    '<div class="karta">' + ZAVER.odhaleniText + "</div>" +
    "<button class=\"tlacitko hlavni\" onclick='zaverEpilog(" + JSON.stringify(epilog) + ")'>Pokračovat</button>"
  );
}

function zaverEpilog(jmeno) {
  vykresli(
    '<div class="epilog"><h2>' + jmeno + "</h2>" +
    '<div class="karta">' + ZAVER.epilogy[jmeno] + "</div></div>" +
    '<button class="tlacitko hlavni" onclick="zaverKonec()">Pokračovat</button>'
  );
}

function zaverKonec() {
  hlavicka.classList.add("skryto");
  vykresli(
    '<div class="konec">' +
    "<h1>SPArK</h1>" +
    "<p>" + ZAVER.konecText + "</p>" +
    '<button class="tlacitko hlavni" onclick="spustHru()">Hrát znovu</button>' +
    "</div>"
  );
}

/* ===== start ===== */

zobrazTitul();