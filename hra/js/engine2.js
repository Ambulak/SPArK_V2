"use strict";

/* ============================================================
   SPArK — 2,5D idle hybrid engine
   Stejná logika jako engine.js (routing, flagy, epilogty), ale:
   - 2,5D pokoj jako trvalé pozadí + HUD
   - idle: fanoušci samy rostou; tap na ring light = postni video
   - na konci debrief: rozbor každé volby (důsledek + lepší volba)
   ============================================================ */

const PRAH_FANOUSKU = 40;
const PRAH_STOPY_DNE = 10;
const PRAH_STOPY_CELKEM = 50;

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
let idleInterval = null;
let tapCooldown = 0;

function novyStav() {
  return {
    den: 1,
    varianta: null,
    fanousci: 0,
    stopa: 0,
    fanousciDenStart: 0,
    stopaDenStart: 0,
    flags: {},
    history: [],
    rozhodnutiIndex: 0,
    obsahStupnice: 0,
    viralPrah: 0
  };
}

/* ===== routing (beze změny oproti engine.js) ===== */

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
  return DENY[den][stav.varianta];
}

function viditelnaRozhodnuti(scenar) {
  return scenar.decisions.filter(function (d) {
    if (d.if && !stav.flags[d.if]) return false;
    if (d.unless && stav.flags[d.unless]) return false;
    return true;
  });
}

/* ===== DOM refs ===== */

const obrazovka = document.getElementById("obrazovka");
const linkyEl = document.getElementById("linky");
const obdobiEl = document.getElementById("obdobi");
const pocetFanEl = document.getElementById("pocet-fan");
const viralFillEl = document.getElementById("viral-fill");
const particleLayer = document.getElementById("particle-layer");
const tapKamera = document.getElementById("tap-kamera");
const scenaEl = document.getElementById("scena");

function vykresli(text) {
  obrazovka.innerHTML = text;
  obrazovka.scrollTop = 0;
}

function aktualniScenar() { return scenarDne(stav.den); }

function aktualniRozhodnuti() {
  const listina = viditelnaRozhodnuti(aktualniScenar());
  return listina[Math.min(stav.rozhodnutiIndex, listina.length - 1)];
}

/* ===== HUD ===== */

function kresliLinky() {
  if (!linkyEl) return;
  let html = "";
  for (let i = 0; i < 5; i++) {
    const trida = i < stav.rozhodnutiIndex ? "linka dokoncena"
      : (i === stav.rozhodnutiIndex ? "linka aktualni" : "linka");
    html += '<div class="' + trida + '"><span></span></div>';
  }
  linkyEl.innerHTML = html;
}

function updateHud() {
  if (!stav) return;
  if (pocetFanEl) pocetFanEl.textContent = stav.fanousci;
  if (obdobiEl) obdobiEl.textContent = "Den " + stav.den;
  if (viralFillEl) {
    const pct = ((stav.fanousci % 40) / 40) * 100;
    viralFillEl.style.width = pct + "%";
  }
  kresliLinky();
}

/* ===== idle: fanoušci samy rostou ===== */

function tickFanousky() {
  if (!stav || stav.den > 7) return;
  const rate = 1 + Math.floor(stav.fanousci / 150);
  stav.fanousci += rate;
  checkViral();
  updateHud();
}

function spustIdle() {
  if (idleInterval) clearInterval(idleInterval);
  idleInterval = setInterval(tickFanousky, 3500);
}

/* viralový burst každých 40 fanoušků */
function checkViral() {
  const prah = Math.floor(stav.fanousci / 40);
  if (prah > stav.viralPrah) {
    stav.viralPrah = prah;
    stav.fanousci += 5;
    spawnViral();
  }
}

/* ===== tap to post (idle jádro) ===== */

function postniTap() {
  if (!stav || stav.den > 7) return;
  const now = Date.now();
  if (now - tapCooldown < 1100) return;
  tapCooldown = now;

  stav.fanousci += 3;
  stav.stopa += 1;           // každý post zvětšuje skrytou stopu
  checkViral();
  updateHud();

  const p = poziceRingLight();
  spawnSrdcecko(p.x, p.y);
  spawnFloat(p.x, p.y, "+3");
}

function poziceRingLight() {
  let x = scenaEl.clientWidth * 0.85;
  let y = scenaEl.clientHeight * 0.42;
  if (tapKamera && scenaEl) {
    const r = tapKamera.getBoundingClientRect();
    const s = scenaEl.getBoundingClientRect();
    x = r.left - s.left + r.width / 2;
    y = r.top - s.top + r.height / 2;
  }
  return { x: x, y: y };
}

function spawnSrdcecko(x, y) {
  const el = document.createElement("div");
  el.className = "srdko";
  el.textContent = ["❤", "💛", "✨", "🔥"][Math.floor(Math.random() * 4)];
  el.style.left = (x + (Math.random() * 40 - 20)) + "px";
  el.style.top = y + "px";
  particleLayer.appendChild(el);
  setTimeout(function () { el.remove(); }, 1200);
}

function spawnFloat(x, y, text) {
  const el = document.createElement("div");
  el.className = "float-n";
  el.textContent = text;
  el.style.left = x + "px";
  el.style.top = (y - 10) + "px";
  particleLayer.appendChild(el);
  setTimeout(function () { el.remove(); }, 1100);
}

function spawnViral() {
  const p = poziceRingLight();
  spawnFloat(p.x, p.y - 20, "VIRÁL +5");
  for (let i = 0; i < 6; i++) spawnSrdcecko(p.x, p.y);
}

if (tapKamera) {
  tapKamera.addEventListener("click", postniTap);
  tapKamera.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); postniTap(); }
  });
}

/* ===== obrazovky ===== */

function zobrazTitul() {
  vykresli(
    '<div class="titulek">' +
    "<h1>SPArK</h1>" +
    '<div class="podtitulek">Sedm dní. Pět rozhodnutí každý den.' +
    "Sparky je mu třináct a od devíti snil, že bude influencer." +
    "Dnes zakládá svůj první účet na Instasparku." +
    "<br><br>Klepni na ring light v pokoji = postni video (a stopa roste).</div>" +
    '<button class="tlacitko hlavni" onclick="spustHru()">Začít</button>' +
    '<div class="upozorneni">Interaktivní příběh · cca 20 minut · jedno prožití</div>' +
    "</div>"
  );
}

function spustHru() {
  stav = novyStav();
  tapCooldown = 0;
  spustIdle();
  updateHud();
  zobrazDen();
}

function zobrazDen() {
  const scenar = aktualniScenar();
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

  // scale/flag okamžitě (ovlivní další rozhodnutí ve dne)
  if (typeof o.scale === "number") stav.obsahStupnice = o.scale;
  if (o.set) stav.flags[o.set] = true;

  // ... ale fanoušky/stopu aplikuje až post-mini-hra
  spustPostMini(d, o);
}

/* ===== POST-MINI-HRA: kolečko se značkou + critical spot + čas ===== */

let pm = null;

const PM_HITS_NUTNO = 3;
const PM_CAS_LIMIT = 5.0;   // sekund
const PM_RYCHLOST = 165;    // stupňů/s
const PM_CRIT_START = 315;  // zlatý oblouk 315°→45° (hranici 0°=nahoře), 90° široký
const PM_CRIT_END = 45;

function spustPostMini(d, o) {
  pm = {
    d: d, o: o,
    hits: 0,
    cas: PM_CAS_LIMIT,
    marker: 0,
    aktivni: true,
    rafId: null, timerId: null, lastT: 0
  };
  renderPostMini();
  pm.lastT = performance.now();
  pm.rafId = requestAnimationFrame(pmTick);
  pm.timerId = setInterval(pmCasTick, 100);
}

function renderPostMini() {
  vykresli(
    '<div class="post-minigame">' +
      '<div class="pm-nadpis">Postni video</div>' +
      '<div class="pm-prompta">Klepni, když je značka ve zlatém oblouku nahoře</div>' +
      '<svg class="pm-kolecko" id="pm-kolecko" viewBox="0 0 200 200">' +
        '<circle cx="100" cy="100" r="80" fill="none" stroke="#262633" stroke-width="16"/>' +
        '<path class="pm-critical" d="M 43.4 43.4 A 80 80 0 0 0 156.6 43.4" fill="none" stroke="#ffd86b" stroke-width="16" stroke-linecap="round"/>' +
        '<g id="pm-marker"><circle cx="100" cy="20" r="10" fill="#ff3d7f" stroke="#fff" stroke-width="2"/></g>' +
      '</svg>' +
      '<div class="pm-hits" id="pm-hits"><span class="pm-hit"></span><span class="pm-hit"></span><span class="pm-hit"></span></div>' +
      '<div class="pm-cas"><div id="pm-cas-bar"></div></div>' +
      '<div class="pm-cas-text" id="pm-cas-text">5.0s</div>' +
      '<button class="tlacitko hlavni pm-klek" id="pm-klek-btn">KLEPNOUT</button>' +
    '</div>'
  );
  const wheel = document.getElementById("pm-kolecko");
  if (wheel) wheel.addEventListener("click", pmKlek);
  const btn = document.getElementById("pm-klek-btn");
  if (btn) btn.addEventListener("click", pmKlek);
}

function pmTick(t) {
  if (!pm || !pm.aktivni) return;
  const dt = (t - pm.lastT) / 1000;
  pm.lastT = t;
  pm.marker = (pm.marker + PM_RYCHLOST * dt) % 360;
  const m = document.getElementById("pm-marker");
  if (m) m.setAttribute("transform", "rotate(" + pm.marker + " 100 100)");
  pm.rafId = requestAnimationFrame(pmTick);
}

function pmCasTick() {
  if (!pm || !pm.aktivni) return;
  pm.cas -= 0.1;
  const bar = document.getElementById("pm-cas-bar");
  if (bar) bar.style.width = Math.max(0, (pm.cas / PM_CAS_LIMIT) * 100) + "%";
  const txt = document.getElementById("pm-cas-text");
  if (txt) txt.textContent = Math.max(0, pm.cas).toFixed(1) + "s";
  if (pm.cas <= 0) pmDokonceni();
}

function pmKlek() {
  if (!pm || !pm.aktivni) return;
  const m = pm.marker;
  const inCrit = (m >= PM_CRIT_START || m <= PM_CRIT_END);
  if (inCrit) {
    pm.hits++;
    flashWheel("hit");
    const p = poziceRingLight();
    spawnSrdcecko(p.x, p.y);
    spawnFloat(p.x, p.y, "+1");
    updateHitsUI();
    if (pm.hits >= PM_HITS_NUTNO) pmDokonceni();
  } else {
    flashWheel("miss");
  }
}

function flashWheel(typ) {
  const w = document.getElementById("pm-kolecko");
  if (!w) return;
  w.classList.remove("pm-flash-hit", "pm-flash-miss");
  void w.offsetWidth;
  w.classList.add(typ === "hit" ? "pm-flash-hit" : "pm-flash-miss");
}

function updateHitsUI() {
  const hits = document.querySelectorAll("#pm-hits .pm-hit");
  for (let i = 0; i < hits.length; i++) {
    if (i < pm.hits) hits[i].classList.add("vyplneno");
  }
}

function pmDokonceni() {
  if (!pm) return;
  pm.aktivni = false;
  if (pm.rafId) cancelAnimationFrame(pm.rafId);
  if (pm.timerId) clearInterval(pm.timerId);

  const uspech = pm.hits / PM_HITS_NUTNO;
  const o = pm.o, d = pm.d;
  const baseFans = (typeof o.fans === "number") ? o.fans : 0;
  let deltaStopy = 0;
  if (typeof o.trace === "number") deltaStopy = o.trace;
  else if (o.traceFrom === "obsahStupnice") deltaStopy = stav.obsahStupnice;

  let bonus = 0;
  if (uspech >= 1) bonus = 5;
  else if (uspech >= 0.67) bonus = 2;
  else if (uspech <= 0) bonus = -3;

  const fans = baseFans + bonus;
  stav.fanousci += fans;
  stav.stopa += deltaStopy;

  stav.history.push({
    den: stav.den,
    cas: d.time || "",
    text: o.text,
    out: o.out,
    trace: deltaStopy,
    fans: fans
  });

  stav.rozhodnutiIndex++;
  kresliLinky();
  updateHud();

  const jePosledni = stav.rozhodnutiIndex >= viditelnaRozhodnuti(aktualniScenar()).length;
  let predvolba = "";
  if (uspech >= 1) predvolba = "PERFECT! ";
  else if (uspech >= 0.67) predvolba = "Dobré načasování. ";
  else if (uspech <= 0) predvolba = "Post se nepovedl… ";

  vykresli(
    '<div class="karta vysledek">' + predvolba + o.out + "</div>" +
    '<button class="tlacitko hlavni" onclick="' +
    (jePosledni ? "denSkoncil()" : "zobrazRozhodnuti()") +
    '">' + (jePosledni ? "Uzavřít den" : "Pokračovat") + "</button>"
  );
  pm = null;
}

function denSkoncil() {
  const scenar = aktualniScenar();
  const prirostek = stav.fanousci - stav.fanousciDenStart;

  vykresli(
    '<div class="den-skoncil">' +
    "<h2>Den skončil</h2>" +
    '<div class="karta" style="text-align:left">' + scenar.end + "</div>" +
    '<div class="fanousci-box">' +
    '<div class="popis">Fanoušci</div>' +
    '<div class="cislo">' + stav.fanousci + "</div>" +
    '<div class="prirustevek">' +
    (prirostek > 0 ? "+" + prirostek + " za dnešek" :
      prirostek < 0 ? prirostek + " za dnešek" : "bez změny za dnešek") +
    "</div></div>" +
    '<button class="tlacitko hlavni" onclick="pokracujVsakrovani()">' +
    (stav.den >= 7 ? "Dohrát týden" : "Pokračovat") + "</button>" +
    "</div>"
  );
}

function pokracujVsakrovani() {
  if (stav.den >= 7) { zobrazZaver(); return; }
  const prirostekStopy = stav.stopa - stav.stopaDenStart;
  stav.varianta = routuj(stav.fanousci, prirostekStopy);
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
    '<button class="tlacitko hlavni" onclick="zaverDebrief()">Rozbor mých voleb</button>'
  );
}

/* ===== debrief: rozbor každé volby ===== */

function zaverDebrief() {
  let html = '<div class="debrief">';
  html += '<div class="debrief-nadpis"><h2>Rozbor tvých voleb</h2>' +
    "<p>Tady jsou tvoje volby za sedm dní — a jak by se daly udělat lépe.</p></div>";

  stav.history.forEach(function (h, idx) {
    const note = debriefPro(h);
    const rizikoTrida = note.riziko ? " riziko" : "";
    html += '<div class="rozhodnuti-karta' + rizikoTrida + '">' +
      '<div class="rk-cas">Den ' + h.den + (h.cas ? " · " + h.cas : "") + "</div>" +
      '<div class="rk-volba">' + h.text + "</div>" +
      '<div class="rk-duvledok">' + note.duvledok + "</div>" +
      '<div class="rk-lepe"><b>Lepší:</b> ' + note.lepe + "</div>" +
      "</div>";
  });

  html += "</div>";
  html += '<button class="tlacitko hlavni" onclick="zaverKonec()">Dokončit</button>';
  vykresli(html);
}

function zaverKonec() {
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