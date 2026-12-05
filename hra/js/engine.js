/* ============================================================
   Vlogger Go Life — engine
   Stavový automat: uvod → scéna 1..5 → reakce → … → zaver
   Závislost: js/data/denN.js (window.DENY)
   ============================================================ */
"use strict";

/* ---------- stav ---------- */
let state = null;

function novyStav() {
  return {
    den: 1,
    scenaIdx: 0,
    fanousci: 0,
    stopa: 0,
    footprint: [],
    mode: "scena",          // 'scena' | 'reakce' | 'zaver'
    stopaZPrvniPostu: 0,    // pro bonus v nacasovani
    prazdnyDen: false       // R1 = D → prázdná varianta nacasovani
  };
}

function hra()      { return window.DENY[state.den]; }
function scena()    { return hra().sceny[state.scenaIdx]; }
function aktualniVolby(s) {
  if (s.special === "prazdno" && state.prazdnyDen && s.prazdnaVolby) return s.prazdnaVolby;
  return s.volby;
}

/* ---------- DOM ---------- */
const $ = (id) => document.getElementById(id);
let elLista, elListaC, elFan, elSrdce, elToasty, elPanel, elNazev,
    elPCas, elText, elVolby, elOverlay, elZF, elZS, elZFP;

function initDom() {
  elLista   = $("lista");
  elListaC  = $("lista-cas");
  elFan     = $("lista-fanousci");
  elSrdce   = $("srdce-ikona");
  elToasty  = $("toasty");
  elPanel   = $("panel");
  elNazev   = $("panel-nazev");
  elPCas    = $("panel-cas");
  elText    = $("panel-text");
  elVolby   = $("panel-volby");
  elOverlay = $("overlay-zaver");
  elZF      = $("zaver-fanousci");
  elZS      = $("zaver-stopa");
  elZFP     = $("zaver-footprint");
}

/* ---------- toast fronta (max 2 naráz) ---------- */
let toastFronta = [];
let aktivniToasty = 0;

function toast(text) {
  if (!text) return;
  toastFronta.push(text);
  _toastTick();
}

function _toastTick() {
  while (aktivniToasty < 2 && toastFronta.length > 0) {
    const text = toastFronta.shift();
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = text;
    elToasty.appendChild(el);
    // vjezd: slide-down + fade 200 ms
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("viditelny")));
    aktivniToasty++;
    setTimeout(() => {
      el.classList.remove("viditelny");   // výjezd: fade 250 ms
      setTimeout(() => {
        el.remove();
        aktivniToasty--;
        _toastTick();
      }, 250);
    }, 2200);
  }
}

function clearToasty() {
  toastFronta = [];
  elToasty.innerHTML = "";
  aktivniToasty = 0;
}

/* ---------- count-up čítače (600 ms) + pop srdítka ---------- */
function countUp(el, from, to, ms) {
  ms = ms || 600;
  const t0 = performance.now();
  function tick(t) {
    const p = Math.min(1, (t - t0) / ms);
    el.textContent = Math.round(from + (to - from) * p);
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function retrigger(el, cls, ms) {
  el.classList.remove(cls);
  void el.getBoundingClientRect();   // force reflow → animace se znovu spustí
  el.classList.add(cls);
  if (ms) setTimeout(() => el.classList.remove(cls), ms);
}

/* ---------- zobrazení scény ---------- */
function zobrazScenu(i) {
  state.mode = "scena";
  state.scenaIdx = i;
  const s = scena();

  elListaC.textContent = s.cas ? "Den " + state.den + " · " + s.cas : "Den " + state.den;

  // přechod panelu: fade-out 200 ms → výměna → fade-in
  elPanel.classList.add("panel-mizi");
  setTimeout(() => {
    naplnPanel(s);
    elPanel.classList.remove("panel-mizi");
    retrigger(elPanel, "panel-vjizdi", 300);
  }, 200);

  // postava: idle běží trvale přes CSS
}

function naplnPanel(s) {
  elNazev.textContent = s.nazev;
  elPCas.textContent = s.cas || "";
  elText.textContent = s.text;

  elVolby.innerHTML = "";
  const volby = aktualniVolby(s);
  volby.forEach((v, i) => {
    const btn = document.createElement("button");
    btn.className = "volba";
    btn.dataset.i = i;

    const t = document.createElement("span");
    t.className = "volba-text";
    t.textContent = v.text;
    btn.appendChild(t);

    if (v.popis) {
      const p = document.createElement("span");
      p.className = "volba-popis";
      p.textContent = v.popis;
      btn.appendChild(p);
    }

    btn.addEventListener("click", () => zvol(i));
    elVolby.appendChild(btn);
  });
}

/* ---------- volba ---------- */
function zvol(i) {
  if (state.mode !== "scena") return;
  state.mode = "reakce";

  const s = scena();
  const v = aktualniVolby(s)[i];

  // vizuál tlačítek: vybrané plné, ostatní ztlumí (40 %)
  const tlacitka = elVolby.querySelectorAll(".volba");
  tlacitka.forEach((b, bi) => {
    b.disabled = true;
    b.classList.toggle("vybrana", bi === i);
    b.classList.toggle("ztlumena", bi !== i);
  });

  // --- aplikace delta ---
  const deltaF = v.fanouci || 0;
  let deltaS = v.stopa || 0;
  if (v.bonus) deltaS += v.bonus * state.stopaZPrvniPostu;

  const staryF = state.fanouci;
  state.fanouci = Math.max(0, state.fanouci + deltaF);   // fanoušci nikdy < 0
  state.stopa += deltaS;
  if (v.footprint) state.footprint.push(v.footprint);

  if (s.id === "prvni-post") state.stopaZPrvniPostu = v.stopa || 0;
  if (v.prazdnyDen) state.prazdnyDen = true;

  // --- postava ---
  const postava = $("postava");
  postava.classList.remove("react", "sad");
  void postava.getBoundingClientRect();
  if (deltaF > 0) {
    postava.classList.add("react");                       // ruka + sparkly, 600 ms
    setTimeout(() => postava.classList.remove("react"), 700);
  } else if (deltaF < 0) {
    postava.classList.add("sad");                         // hlava + půlměsíce
    setTimeout(() => postava.classList.remove("sad"), 1300);
  }

  // --- toast ---
  toast(v.reakce);

  // --- čítače ---
  if (deltaF !== 0) {
    countUp(elFan, staryF, state.fanouci);
    retrigger(elSrdce, "pop", 450);
    const chip = elSrdce.parentElement;
    chip.classList.remove("pozitiv", "negativ");
    void chip.getBoundingClientRect();
    chip.classList.add(deltaF > 0 ? "pozitiv" : "negativ");
    setTimeout(() => chip.classList.remove("pozitiv", "negativ"), 1000);
    if (deltaF < 0) retrigger(elLista, "shake", 350);     // otřes lišty
  }

  // --- další scéna ---
  const pauza = (v.reakce || deltaF !== 0) ? 1400 : 350;
  setTimeout(_dalsi, pauza);
}

function _dalsi() {
  const sceny = hra().sceny;
  if (state.scenaIdx + 1 >= sceny.length) {
    zaverDne();
  } else {
    zobrazScenu(state.scenaIdx + 1);
  }
}

/* ---------- závěr dne ---------- */
function zaverDne() {
  state.mode = "zaver";

  elZF.textContent = "0";
  countUp(elZF, 0, state.fanouci, 800);

  elZS.textContent = "Digitální stopa: " + state.stopa;

  elZFP.innerHTML = "";
  if (state.footprint.length === 0) {
    const li = document.createElement("li");
    li.className = "stopa-cista";
    li.textContent = "Žádné osobní detaily — čistá stopa.";
    elZFP.appendChild(li);
  } else {
    state.footprint.forEach((f) => {
      const li = document.createElement("li");
      li.textContent = f.popis;
      elZFP.appendChild(li);
    });
  }

  elOverlay.classList.remove("skryto");
  retrigger(elOverlay, "vjizdi", 400);
}

/* ---------- start / restart ---------- */
function startHry() {
  state = novyStav();
  clearToasty();
  elOverlay.classList.add("skryto");
  elFan.textContent = "0";
  elListaC.textContent = "Den 1";

  const postava = $("postava");
  postava.classList.remove("react", "sad");

  zobrazScenu(0);
}

/* ---------- init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initDom();
  $("btn-restart").addEventListener("click", startHry);
  startHry();
});