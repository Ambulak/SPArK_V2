/* ============================================================
   Vlogger Go Life — demo
   Zvuk: WebAudio syntéza SFX + ambient (žádné audio soubory).
   Vlastní člen 4 (viz ukoly-4-agentu.md → Osoba 4).

   Kontrakt:
     window.ZVUK = { init, play(jmeno), vypniZapni(zap), jeZaply(), podnebi(p) }

   play(jmeno) — jmena SFX:
     "klik" "vyhra" "prohra" "platba" "zprava" "srdce" "noc"
   vypniZapni(zap) — globální přepínač; default VYPNUTO.
     Engine volá z přepínače „Zvukové efekty" v Nastavení
     (stav._nastaveni.zvuk). play() je tiše, když zvuk je vypnutý.
   podnebi("den" | "vecer" | "noc") — mění ambient pad s pomalým
     crossfade (~1,5 s). Engine ji může volat přímo z nastavPodne();
     po zapnutí zvuku si ZVUK navíc sám sleduje třídy na #mistnost
     (MutationObserver) — .noc → "noc", .vecer → "vecer", jinak "den".
   init() — zrušený/uzavřený AudioContext znovu rozjet (mobilní
     autoplay policies); volat při prvním uživatelském gestu,
     ideálně z Nastavení při zapnutí.

   Pravidla: typeof guard na AudioContext, try/catch všude,
   suspend/resume; bez zvuk.js hra běží dál (engine guarduje
   `if (window.ZVUK) …`). Žádný side-effect při načtení kromě
   přiřazení window.ZVUK.
   ============================================================ */
(function () {
  "use strict";

  if (!window || typeof window !== "object") return;

  let zaply = false;
  let ctx = null;
  let ambient = null;          // { master, zdroje: [osc…], uzel: GainNode }
  let aktualniPodnebi = null;  // posledni zavedene podnebi
  let observer = null;

  function AudioContextKonstruktor() {
    return window.AudioContext || window.webkitAudioContext || null;
  }

  // AudioContext se lazy-initializuje — až při prvním reálném zvuku
  // (na file:// i v mobilu bez gestu by se nechal spustit).
  function ensureCtx() {
    const Ac = AudioContextKonstruktor();
    if (!Ac) return null;
    if (!ctx) {
      try { ctx = new Ac(); } catch (e) { return null; }
    }
    if (ctx.state === "suspended") {
      try { ctx.resume(); } catch (e) { /* zkusí se znovu příští hra */ }
    }
    return ctx;
  }

  // ---------- SFX: krátké syntetické obálky ----------
  // [frekvence Hz, typ vlny, délka s, zpoždění s, hlasitost]
  const SFX = {
    klik:   [[700,  "square",   0.055, 0.00, 0.07]],
    vyhra:  [[523,  "sine",     0.12,  0.00, 0.10],
             [659,  "sine",     0.12,  0.09, 0.10],
             [784,  "sine",     0.13,  0.18, 0.10],
             [1046, "sine",     0.24,  0.27, 0.11]],
    prohra: [[392,  "sawtooth", 0.16,  0.00, 0.06],
             [311,  "sawtooth", 0.18,  0.14, 0.06],
             [233,  "sawtooth", 0.30,  0.28, 0.06]],
    platba: [[988,  "triangle", 0.09,  0.00, 0.11],
             [1319, "triangle", 0.17,  0.09, 0.11]],
    zprava: [[880,  "sine",     0.08,  0.00, 0.09],
             [1175, "sine",     0.15,  0.08, 0.09]],
    srdce:  [[523,  "sine",     0.10,  0.00, 0.10],
             [659,  "sine",     0.16,  0.05, 0.10]],
    noc:    [[196,  "sine",     0.55,  0.00, 0.06],
             [294,  "sine",     0.55,  0.02, 0.045]]
  };

  function hraSfx(nazev) {
    const vzor = SFX[nazev];
    if (!vzor) return;
    const c = ensureCtx();
    if (!c) return;
    const t0 = c.currentTime + 0.01;
    for (const [f, typ, delka, zpoz, hlas] of vzor) {
      try {
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = typ;
        osc.frequency.value = f;
        g.gain.setValueAtTime(hlas, t0 + zpoz);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + zpoz + delka);
        osc.connect(g);
        g.connect(c.destination);
        osc.start(t0 + zpoz);
        osc.stop(t0 + zpoz + delka + 0.02);
      } catch (e) { /* zvuk je nepovinný */ }
    }
  }

  function play(jmeno) {
    if (!zaply) return;
    try { hraSfx(jmeno); } catch (e) { /* nepovinné */ }
  }

  // ---------- Ambient: tiché polynomialní pady ----------
  // gain ≤ 0.05, pomalý crossfade při střídání podnebí
  const PODNEBI = {
    den:   { frekvence: [261.63, 329.63, 392.00], typ: "sine",     gain: 0.034, lfoHz: 0.07, lfoHloubka: 0.008 },
    vecer: { frekvence: [220.00, 277.18, 329.63], typ: "triangle", gain: 0.028, lfoHz: 0.05, lfoHloubka: 0.006 },
    noc:   { frekvence: [174.61, 130.81, 196.00], typ: "sine",     gain: 0.038, lfoHz: 0.035, lfoHloubka: 0.010 }
  };

  function zastavAmbient() {
    if (!ambient) return;
    const a = ambient;
    ambient = null;
    try {
      const c = ctx;
      if (a.master && c) {
        a.master.gain.cancelScheduledValues(c.currentTime);
        a.master.gain.setValueAtTime(a.master.gain.value, c.currentTime);
        a.master.gain.linearRampToValueAtTime(0.0001, c.currentTime + 1.2);
        const zdroje = a.zdroje.slice();
        setTimeout(() => {
          for (const z of zdroje) { try { z.stop(); } catch (e) {} }
          try { a.master.disconnect(); } catch (e) {}
        }, 1400);
      }
    } catch (e) { /* nepovinné */ }
  }

  function spustAmbient(podnebi) {
    const cfg = PODNEBI[podnebi];
    const c = ensureCtx();
    if (!c || !cfg) return;
    zastavAmbient();
    try {
      const master = c.createGain();
      master.gain.setValueAtTime(0.0001, c.currentTime);
      master.gain.linearRampToValueAtTime(cfg.gain, c.currentTime + 1.5);
      master.connect(c.destination);

      // pomalý LFO do gainu — pad „dýchá"
      const lfo = c.createOscillator();
      const lfoGain = c.createGain();
      lfo.type = "sine";
      lfo.frequency.value = cfg.lfoHz;
      lfoGain.gain.value = cfg.lfoHloubka;
      lfo.connect(lfoGain);
      lfoGain.connect(master.gain);
      lfo.start();

      const zdroje = [lfo];
      for (const f of cfg.frekvence) {
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = cfg.typ;
        osc.frequency.value = f;
        g.gain.value = 1 / cfg.frekvence.length;
        osc.connect(g);
        g.connect(master);
        osc.start();
        zdroje.push(osc);
      }
      ambient = { master, zdroje };
    } catch (e) { ambient = null; }
  }

  function zavediPodnebi(p) {
    if (!PODNEBI[p]) return;
    if (aktualniPodnebi === p) return;
    aktualniPodnebi = p;
    if (zaply && ctx) spustAmbient(p);
  }

  function podnebi(p) {
    try { zavediPodnebi(p); } catch (e) { /* nepovinné */ }
  }

  // engine/engine.js nastavuje .vecer na #mistnost, O3 přidá .noc —
  // observer drží ambient v syncu bez zásahu do enginu
  function sledujMistnost() {
    if (observer) return;
    const mistnost = typeof document !== "undefined"
      ? document.getElementById("mistnost")
      : null;
    if (!mistnost || typeof MutationObserver === "undefined") return;
    try {
      const aktualniZMistnosti = () => {
        const cls = mistnost.classList;
        if (cls.contains("noc")) return "noc";
        if (cls.contains("vecer")) return "vecer";
        return "den";
      };
      zavediPodnebi(aktualniZMistnosti());
      observer = new MutationObserver(() => {
        if (!zaply) return;
        try { zavediPodnebi(aktualniZMistnosti()); } catch (e) {}
      });
      observer.observe(mistnost, { attributes: true, attributeFilter: ["class"] });
    } catch (e) { /* nepovinné */ }
  }

  // ---------- veřejné API ----------
  function init() {
    try {
      if (!zaply) return;
      if (!ensureCtx()) return;
      sledujMistnost();
      if (aktualniPodnebi) spustAmbient(aktualniPodnebi);
    } catch (e) { /* zvuk je nepovinný */ }
  }

  function vypniZapni(zap) {
    zaply = !!zap;
    try {
      if (!zaply) {
        zastavAmbient();
        if (observer) { observer.disconnect(); observer = null; }
        if (ctx) { try { ctx.suspend(); } catch (e) {} }
      } else {
        init();
      }
    } catch (e) { /* nepovinné */ }
  }

  function jeZaply() { return zaply; }

  // při načtení NEINICIALIZUJEME nic — jen publishujeme API.
  // Ambient se rozběhne až po prvním vypniZapni(true) / init().
  window.ZVUK = { init, play, vypniZapni, jeZaply, podnebi };
})();
