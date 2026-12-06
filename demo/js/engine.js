/* ============================================================
   Vlogger Go Life — demo
   Engine: stavový automat, rendering UI, aplikace, animace,
   multi-day routing a ukládání do localStorage.
   Vlastní člen 1 (viz UKOLY-TYM.md).

   Datový kontrakt: window.DNY / window.ROUTING / window.GEORGE /
   window.ZAVER z js/data.js.
   Vizuální kontrakt: ID/třídy z spark.html + css/style.css (tým 2).
   ============================================================ */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);

  // ---------- stav ----------
  let stav = null;

  let vybranyVzhled = "kluk";
  function aplikujVzhled() {
    const v = stav && stav.vzhled === "holka" ? "holka" : "kluk";
    document.body.dataset.vzhled = v;
  }

  function novyStav(jmeno) {
    const g = window.GEORGE;
    return {
      jmeno,
      vzhled: vybranyVzhled,    // kluk (modrá) | holka (růžová)
      den: 1,                   // interní ID dne (key ve window.DNY)
      stopaZacatekDne: 0,       // pro routing „přírůstek stopy během dne"
      scenaIdx: 0,
      mode: "scena",            // scena |reakce| zaver
      sledujici: 0,
      sledujiciZobr: 0,
      den1Hotovo: false,
      telefon: null,
      denniHistorie: [],
      stopa: 0,                 // 0 čistá · 1 osobní · 2 odhalující
      footprint: [],
      volby: [],                // id vybraných voleb
      posty: [],                // příspěvky pro Sparkgram
      georgeZustatek: g.pocatecniZustatek,
      transakce: g.transakce.slice(),
      // Zprávy: id přečtených + počet najednou viděných (pro badge/toast)
      _zpravyPrectene: [],
      _zpravyVidenoPocet: 0,
      // Nastavení (aplikace Nastavení; přepínače fungují)
      _nastaveni: { vecerForce: false },
      baterie: 100,
      nakupy: [],
      // Hudba + mini-hra
      _hudba: null,
      _nejlepsiSkore: 0,
      _nejlepsiSkore2: 0
    };
  }

  // data aktuálního dne
  function dataDne() {
    return window.DNY[stav.den];
  }

  // ---------- ukládání (localStorage) ----------
  const SAVE_KEY = "vgl-demo-save";

  function ulozHru() {
    if (!stav) return;
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(stav)); }
    catch (e) { /* file:// nebo plná schránka — hru to nezastaví */ }
  }

  function nactiUlozenouHru() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      if (!s || !window.DNY[s.den]) return null;
      return s;
    } catch (e) { return null; }
  }

  function smazUlozenouHru() {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
  }

  // ---------- pomocné ----------
  function barvaAvatar(jmeno) {
    const paleta = ["#6c63ff", "#ff6b6b", "#43b581", "#f4a259", "#4facfe", "#a78bfa"];
    let n = 0;
    for (const p of jmeno) n = (n * 31 + p.codePointAt(0)) % 997;
    return paleta[n % paleta.length];
  }

  function renderKomentar(k, delayIndex) {
    const div = document.createElement("div");
    div.className = "koment";
    const av = document.createElement("div");
    av.className = "koment-avatar";
    av.style.background = barvaAvatar(k.uzivatel);
    av.textContent = k.uzivatel[0].toUpperCase();
    const tx = document.createElement("div");
    tx.className = "koment-text";
    const b = document.createElement("b");
    b.textContent = "@" + k.uzivatel;
    tx.appendChild(b);
    tx.appendChild(document.createTextNode(k.text));
    div.appendChild(av);
    div.appendChild(tx);
    return div;
  }

  // toasty: max 2 naráz
  const toastFronta = [];
  function toast(ikona, text, priKlepnuti, trvale) {
    const box = $("toasty");
    const el = document.createElement("div");
    el.className = "toast";
    if (priKlepnuti) {
      el.style.cursor = "pointer";
      el.style.pointerEvents = "auto";
      el.addEventListener("click", () => { priKlepnuti(); el.classList.add("odchaz"); });
    }
    el.innerHTML = `<span class="toast-ikona">${ikona}</span><span></span>`;
    el.lastChild.textContent = text;
    box.appendChild(el);
    toastFronta.push(el);
    while (toastFronta.length > 2) {
      const starsi = toastFronta.shift();
      if (starsi && starsi.parentNode) starsi.parentNode.removeChild(starsi);
    }
    if (trvale) return el;   // ukázkové oznámení v návodu zmizí, až ho návod odstraní
    // doba podle délky textu, ať ji hráč stihne přečíst
    const doba = Math.min(9000, 3800 + String(text).length * 55);
    setTimeout(() => {
      el.classList.add("odchaz");
      setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
        const i = toastFronta.indexOf(el);
        if (i >= 0) toastFronta.splice(i, 1);
      }, 260);
    }, doba);
    return el;
  }

  // Sledující se ve hře ukazují jen jako celkový počet ve Sparkgramu a jen
  // „zpožděně": snímek se obnoví až na začátku dne, ne hned po volbě.
  function obnovZobrazeneSledujici() {
    stav.sledujiciZobr = stav.sledujici;
    aktualizujListu();
  }

  // Horní lišta ukazuje počet sledujících — stejné „zpožděné“ číslo jako Sparkgram
  // (mění se až na začátku dne), takže neprozradí dopad právě udělané volby.
  let posledniPocetListy = null;
  function aktualizujListu() {
    const el = $("lihta-pocet");
    if (!el || !stav) return;
    const n = Math.max(0, Math.round(stav.sledujiciZobr || 0));
    el.textContent = n.toLocaleString("cs-CZ");
    if (posledniPocetListy !== null && n !== posledniPocetListy) {
      const box = $("lihta-vpravo");
      const trida = n > posledniPocetListy ? "pop" : "minus";
      box.classList.remove("pop", "minus"); void box.offsetWidth; box.classList.add(trida);
      setTimeout(() => box.classList.remove(trida), 700);
    }
    posledniPocetListy = n;
  }

  // ---------- nastavení mimo uloženou hru (zvuk, tutorial) ----------
  // Přežije restart i novou hru; zvukové efekty jsou výchozně zapnuté.
  const PREFS_KEY = "spark-prefs";
  const prefs = { zvuk: true, tutorialHotovy: false, zarizeni: null, uvodHotovy: false };
  try { Object.assign(prefs, JSON.parse(localStorage.getItem(PREFS_KEY) || "{}")); } catch (e) {}
  function ulozPrefs() {
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (e) {}
  }

  // ---------- zvuk (WebAudio, žádné soubory) ----------
  let audioCtx = null;
  function zvukCtx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = audioCtx || new AC();
    if (audioCtx.state === "suspended") { const pr = audioCtx.resume(); if (pr && pr.catch) pr.catch(() => {}); }
    return audioCtx;
  }
  function baterieVybita() { return !!stav && stav.baterie <= 0; }

  function pip(frekvence, trva = 0.09, typ = "sine", hlasitost = 0.12) {
    if (!prefs.zvuk || baterieVybita()) return;
    try {
      const c = zvukCtx();
      if (!c) return;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = typ;
      osc.frequency.value = frekvence;
      gain.gain.setValueAtTime(hlasitost, c.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + trva);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start();
      osc.stop(c.currentTime + trva);
    } catch (e) { /* zvuk je nepovinný — hra běží dál */ }
  }

  // ---------- baterie telefonu ----------
  // Spotřeba: otevřený telefon nebo aplikace −1 % za minutu, hudba navíc −1 % za minutu.
  // Nabíjení: zavřený telefon v pokoji (bez hudby) +12 % za minutu; powerbanka +50 %;
  // každé ráno aspoň 80 %. Při 0 % se jen ztiší zvuky a hudba, nic se nezamkne.
  const BAT_TIK = 5;                 // sekundy mezi kroky
  const BAT_TELEFON = 1 / 60;        // % za sekundu
  const BAT_HUDBA = 1 / 60;
  const BAT_NABIJENI = 0.2;

  function telefonOtevren() {
    const t = $("telefon");
    return !t.classList.contains("skryto") && !t.classList.contains("zavira");
  }
  function appOtevrena() { return !$("app-prekryti").classList.contains("skryto"); }

  function ukazBaterii() {
    if (!stav) return;
    const v = Math.round(stav.baterie);
    const f = $("fab-bat");
    if (f) {
      f.textContent = (v <= 0 ? "🪫 " : "🔋 ") + v + " %";
      f.classList.toggle("nizka", v <= 20);
      f.title = v <= 0 ? "Baterie je vybitá. Zvuky i hudba jsou vypnuté. V pokoji telefon nabiješ." : "Baterie";
    }
    const h = $("hud-bat");
    if (h) h.textContent = "Baterie " + v + " %";
    if (telefonOtevren()) telefonPosli({ type: "baterie", value: stav.baterie });
  }

  function bateriePosun(sek) {
    if (!stav) return;
    const pred = stav.baterie;
    const pouziva = telefonOtevren() || appOtevrena();
    let d = 0;
    if (pouziva) d -= BAT_TELEFON * sek;
    if (stav._hudba) d -= BAT_HUDBA * sek;
    if (!pouziva && !stav._hudba) d += BAT_NABIJENI * sek;
    stav.baterie = Math.max(0, Math.min(100, stav.baterie + d));
    if (stav.baterie <= 0 && pred > 0) {
      stopHudba();
      stav._hudba = null;
      toast("🪫", "Baterie je vybitá. Zvuky i hudba jsou vypnuté. V pokoji telefon nabiješ.");
    } else if (stav.baterie <= 20 && pred > 20 && !stav._bat20) {
      stav._bat20 = true;
      toast("🔋", "Baterie pod 20 %. Nabije se v pokoji, nebo kup powerbanku v aplikaci George.");
    }
    if (stav.baterie > 30) stav._bat20 = false;
    autoHudbaStart();   // po nabití / po skončení ukolébavky se podkres sám vrátí
    ukazBaterii();
  }

  // ---------- hudba: generované nálady (WebAudio, bez souborů) ----------
  const NALADY = [
    { id: "klid", title: "Klid", autor: "Pomalé měkké tóny", emoji: "🌙", interval: 900, vlna: "sine", vol: 0.07,
      noty: [261.63, 329.63, 392, 493.88, 392, 329.63] },
    { id: "tempo", title: "Tempo", autor: "Svižný rytmus na tvoření", emoji: "⚡", interval: 260, vlna: "triangle", vol: 0.06, bas: true,
      noty: [196, 246.94, 293.66, 392, 293.66, 246.94, 220, 293.66] },
    { id: "vecer", title: "Večer", autor: "Teplé akordy před spaním", emoji: "🛋️", interval: 1300, vlna: "sine", vol: 0.05,
      noty: [[220, 277.18, 329.63], [174.61, 220, 261.63], [196, 246.94, 293.66], [164.81, 207.65, 246.94]] },
    { id: "neon", title: "Neon", autor: "Syntezátorový podkres (Hudba+)", emoji: "🎹", interval: 420, vlna: "sawtooth", vol: 0.035, plus: true,
      noty: [130.81, 164.81, 196, 261.63, 196, 164.81] }
  ];
  let hudbaTimer = null;
  let hudbaIdx = 0;

  function dostupneNalady() {
    return NALADY.filter((n) => !n.plus || (stav && stav.nakupy.indexOf("hudbaplus") >= 0));
  }
  function ton(f, dur, vlna, vol) {
    if (!prefs.zvuk || baterieVybita()) return;
    const c = zvukCtx();
    if (!c) return;
    const o = c.createOscillator();
    const g = c.createGain();
    const t = c.currentTime;
    o.type = vlna;
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.05);
  }
  // ---------- ukolébavka na konci dne: „Teplé akordy před spaním“ ----------
  // Vlastní krátký motiv (Fmaj7 – C – G – Am, pomalé rozložené akordy),
  // generovaný WebAudiem. Žádný soubor ani cizí hudba.
  const UKOLEBAVKA_AKORDY = [
    [174.61, 220, 261.63, 329.63],
    [130.81, 164.81, 196, 261.63],
    [196, 246.94, 293.66, 392],
    [220, 261.63, 329.63, 440]
  ];
  const UKOLEBAVKA_MELODIE = [523.25, 493.88, 440, 392];
  function ukolebavka() {
    if (!prefs.zvuk || baterieVybita() || !zvukCtx()) return;
    stopHudba();
    autoPauzaDo = Date.now() + 12000;   // po dobu ukolébavky automatická hudba mlčí
    if (stav) stav._hudba = null;
    UKOLEBAVKA_AKORDY.forEach((a, i) => {
      setTimeout(() => {
        ton(a[0] / 2, 2.6, "sine", 0.06);
        [1, 2, 3].forEach((k, j) => setTimeout(() => ton(a[k], 1.6, "sine", 0.04), j * 500));
        setTimeout(() => ton(UKOLEBAVKA_MELODIE[i], 1.8, "triangle", 0.035), 300);
      }, i * 2400);
    });
  }

  function stopHudba() {
    if (hudbaTimer) { hudbaTimer = null; }
    if (window.HUDBA) window.HUDBA.stop();
    autoBezi = false;
  }

  // ---------- automatická hudba ----------
  // Po startu hry (první klepnutí povolí zvuk v prohlížeči) hraje podkres bez konce.
  // Skladbu generuje js/hudba.js: akordové postupy, pad, basa, arpeggio, melodie, jemné bicí,
  // každých 8 taktů nová tónina, tempo a styl, takže se nikdy přesně neopakuje.
  // Nestojí baterii (na rozdíl od hudby ze seznamu v telefonu). Ručně pustená nebo zastavená
  // hudba má přednost.
  let autoBezi = false;
  let autoVypnuto = false;      // hráč hudbu v telefonu zastavil sám
  let autoPauzaDo = 0;          // např. po dobu ukolébavky
  function hudbaPovolena() { return !!prefs.zvuk && !baterieVybita(); }
  function hudbaInit() {
    if (window.HUDBA && !hudbaInit.hotovo) {
      hudbaInit.hotovo = true;
      window.HUDBA.init({
        ctx: () => zvukCtx(),
        smi: () => hudbaPovolena(),
        plus: () => !!(stav && stav.nakupy && stav.nakupy.indexOf("hudbaplus") >= 0),
        cast: () => castDne()
      });
    }
    return !!window.HUDBA;
  }
  // Část dne podle času aktuální scény (např. "8:00", "19:30"); závěr dne = noc.
  function castDne() {
    if (!stav) return "den";
    if (stav.mode === "zaver") return "noc";
    let cas = "";
    try { const sc = dataDne().sceny[stav.scenaIdx]; cas = (sc && sc.cas) || ""; } catch (e) { /* bez času */ }
    const m = /^(\d{1,2})\s*[:.]/.exec(String(cas));
    if (!m) return "den";
    const h = parseInt(m[1], 10);
    if (h >= 23 || h < 5) return "noc";
    if (h < 10) return "rano";
    if (h < 17) return "den";
    if (h < 20) return "podvecer";
    return "vecer";
  }
  let posledniCast = null;
  function hudbaPodleCasti() {
    const c = castDne();
    if (c === posledniCast) return;
    const bylo = posledniCast;
    posledniCast = c;
    if (bylo !== null && autoHudbaBezi()) window.HUDBA.castDne();
  }
  function autoHudbaBezi() { return autoBezi && !!window.HUDBA && window.HUDBA.bezi(); }
  function autoHudbaStop() {
    if (autoBezi && window.HUDBA) window.HUDBA.stop();
    autoBezi = false;
  }
  function autoHudbaStart() {
    if (!hudbaInit() || autoHudbaBezi() || hudbaTimer || !stav || stav._hudba || autoVypnuto) return;
    if (!hudbaPovolena() || Date.now() < autoPauzaDo || !zvukCtx()) return;
    autoBezi = window.HUDBA.start("auto");
  }

  function hrajNaladu(n) {
    stopHudba();
    if (!hudbaInit()) return;
    if (window.HUDBA.start(n.id)) hudbaTimer = true;
  }

  // ---------- George: události + provize ----------
  function zkontrolujGeorge() {
    for (const u of window.GEORGE.udalosti) {
      if (u.podminka(stav)) {
        for (const t of u.transakce) {
          stav.transakce.push(Object.assign({ novy: true }, t));
          stav.georgeZustatek += t.castka;
        }
        if (u.oznac) stav[u.oznac] = true;
      }
    }
  }

  // provize z příspěvku: 1 Kč za castkaZaLajky lajků (konfig v data.js → GEORGE)
  function provizeZPostu(v) {
    if (!v.post || !v.laiky || v.laiky <= 0) return;
    const delitel = window.GEORGE.castkaZaLajky || 10;
    const castka = Math.floor(v.laiky / delitel);
    if (castka <= 0) return;
    stav.transakce.push({
      novy: true,
      popis: "Odměna za příspěvek",
      castka,
      den: `Den ${dataDne().den}`
    });
    stav.georgeZustatek += castka;
  }

  // ---------- Zprávy: badge + toast ----------
  function zpravyViditelne() {
    return (window.ZPRAVY || []).filter((z) => {
      try { return !!z.podminka(stav); } catch (e) { return false; }
    });
  }

  function zkontrolujZpravy() {
    const viditelne = zpravyViditelne();
    const neprectene = viditelne.filter((z) => stav._zpravyPrectene.indexOf(z.id) < 0);
    const badge = $("ap-zpravy-badge");
    if (badge) badge.classList.toggle("skryto", neprectene.length === 0);
    if (viditelne.length > (stav._zpravyVidenoPocet || 0)) {
      stav._zpravyVidenoPocet = viditelne.length;
      toast("💬", "Máš novou zprávu.");
      pip(440, 0.08);
    }
  }

  // souhrn notifikací — volá se po každé volbě, začátku dne a odměně z hry
  function zkontrolujNotifikace() {
    zkontrolujGeorge();
    zkontrolujZpravy();
  }

  // ---------- scény ----------
  // podnebí místnosti podle času scény; vrstvy jsou přírůstkové
  // (kontrakt člena 1 — viz komentář u sekce „ČLEN 1 — FÁZE 2" v style.css):
  //   .rano  — scény od 8:00 (h < 9), jen když není nucený večer
  //   .vecer — od 18:00, nebo přepínač „Vždy večer" v Nastavení
  //   .noc   — od 21:00 (finale scény 21:47+), kombinuje se .vecer
  function nastavPodne(cas) {
    const h = parseInt(String(cas || "9:00"), 10);
    const nucenyVecer = stav && stav._nastaveni && stav._nastaveni.vecerForce;
    const vecer = h >= 18 || !!nucenyVecer;
    const mistnost = $("mistnost");
    mistnost.classList.toggle("vecer", vecer);
    mistnost.classList.toggle("rano", h < 9 && !vecer);
    mistnost.classList.toggle("noc", h >= 21);
  }

  // štítek dne pro hráče: jen číslo (název verze by prozrazoval vývoj hry)
  function stitekDne(d) {
    return d.id === 10 ? "Závěr" : `Den ${d.den}`;
  }

  function zobrazScenu(i) {
    const scena = dataDne().sceny[i];
    stav.mode = "scena";
    stav.scenaIdx = i;

    const panel = $("panel");
    panel.classList.add("prechod");
    setTimeout(() => {
      $("panel-nazev").textContent = scena.nazev;
      $("panel-cas").textContent = scena.cas;
      nastavPodne(scena.cas);
      $("mistnost").classList.toggle("rodina", !!scena.rodina);
      if (stav.den !== 1 && stav.den !== 10) {
        setTimeout(() => { if (!telefonOtevren()) toast("📋", `Nový úkol: ${scena.ukol}`, ukazUkol); }, 500);
      }
      $("lihta-ukol").textContent = `${stitekDne(dataDne())} · ${scena.ukol}`;
      aktualizujListu();
      hudbaPodleCasti();
      $("panel-text").textContent =
        typeof scena.text === "function" ? scena.text(stav) : scena.text;

      const volbyBox = $("panel-volby");
      volbyBox.innerHTML = "";
      if (jeTelefonniDen()) {
        // dny 2–7: rozhodnutí se dělají v telefonu (oznámení → aplikace → volba);
        // v Úkolu je to oznámení, které telefon dostal: kam jít a co udělat
        $("panel-text").textContent = textUkolu(scena, window.TSCENY && window.TSCENY[scena.id]);
        const btn = document.createElement("button");
        btn.className = "tlacitko-volba";
        const b = document.createElement("span");
        b.textContent = "📱 Otevřít telefon";
        btn.appendChild(b);
        btn.addEventListener("click", otevriTelefon);
        volbyBox.appendChild(btn);
        $("telefon-fab").classList.add("novy-ukol");
        if (telefonOtevren()) syncTelefon();
      } else for (const v of scena.volby) {
        const btn = document.createElement("button");
        btn.className = "tlacitko-volba";
        const b = document.createElement("span");
        b.textContent = v.text;
        btn.appendChild(b);
        // v.popis se záměrně nevykresluje: popisky voleb často napovídaly dopad
        btn.addEventListener("click", () => (v.telefon ? otevriTelefon() : zvol(v, btn)));
        volbyBox.appendChild(btn);
      }

      $("panel-react").classList.add("skryto");
      volbyBox.classList.remove("skryto");
      panel.classList.remove("prechod");
      // nová scéna se vždy ukáže, i když hráč panel předtím schoval tlačítkem Úkol
      if (stav.mode !== "zaver") {
        panel.classList.remove("skryto");
        $("ukol-badge").classList.add("skryto");
      }
    }, 180);
  }

  // skryté dopady volby do stavu (volá se po volbě ve scéně i po dni 1 z telefonu)
  function aplikujDopad(v, opt) {
    opt = opt || {};
    stav.sledujici = Math.max(0, stav.sledujici + v.sledujici);
    stav.stopa = Math.max(stav.stopa, v.stopa);
    stav.volby.push(v.id);
    if (v.footprint) {
      // u každé položky si pamatujeme den a volbu pro závěrečný přehled
      stav.footprint.push(Object.assign({}, v.footprint, {
        den: opt.den || dataDne().den,
        volba: v.text,
        volbaId: v.id
      }));
    }
    if (v.post) {
      stav.posty.push(Object.assign(
        {
          autor: stav.jmeno,
          laiky: v.laiky || 0,
          _scenaId: opt.scenaId || dataDne().sceny[stav.scenaIdx].id,
          _volbaId: v.id,
          _den1: !!opt.den1,
          _denZobr: opt.den ? Math.min(opt.den, 7) : dataDne().den
        },
        v.post
      ));
      // výdělek z příspěvku (George): provize z lajků
      provizeZPostu(v);
    }
  }

  function zvol(v, btn) {
    if (stav.mode !== "scena") return;
    stav.mode = "reakce";
    pip(520, 0.08, "triangle");

    aplikujDopad(v);

    // vizuál voleb
    const tlacitka = $("panel-volby").querySelectorAll(".tlacitko-volba");
    tlacitka.forEach((b) => {
      if (b !== btn) b.classList.add("ztlumena");
    });
    if (btn) btn.classList.add("vybrana");

    // animace postavy: pro všechny volby stejná neutrální reakce
    // (výraz nesmí prozradit dopad volby)
    const mistnost = $("mistnost");
    const vyskladaneVyrazy = ["react", "sad", "nadsene", "decidovany", "unaveny"];
    mistnost.classList.remove(...vyskladaneVyrazy);
    void mistnost.offsetWidth; // restart animace
    mistnost.classList.add("react");
    setTimeout(() => mistnost.classList.remove(...vyskladaneVyrazy), 1200);

    // reakce: komentáře + delta + následek
    const komBox = $("react-komentare");
    komBox.innerHTML = "";
    (v.komentar || []).forEach((k, i) => komBox.appendChild(renderKomentar(k, i)));

    $("react-vysledek").textContent = v.vysledek;

    setTimeout(() => {
      $("panel-volby").classList.add("skryto");
      $("panel-react").classList.remove("skryto");
    }, 250);

    ulozHru();
  }

  function dalsi() {
    const dalsiIdx = stav.scenaIdx + 1;
    if (dalsiIdx >= dataDne().sceny.length) {
      zaverDne();
    } else {
      zobrazScenu(dalsiIdx);
      ulozHru();
    }
  }

  // ---------- závěr dne + routing ----------
  function zaverDne(bezZvuku) {
    stav.mode = "zaver";
    const d = dataDne();
    if (!bezZvuku) ukolebavka();
    const z = d.zaver || window.ZAVER;
    $("zaver-nadpis").textContent = d.id === 10 ? "Konec" : `Den ${d.den} skončil`;
    // skryté dopady: interní denní záznam pro závěrečný přehled (nezobrazuje se)
    stav.denniHistorie = stav.denniHistorie || [];
    stav.denniHistorie = stav.denniHistorie.filter((h) => h.denId !== stav.den);
    stav.denniHistorie.push({
      denId: stav.den, den: d.den, sledujici: stav.sledujici,
      stopa: stav.stopa, footprint: stav.footprint.length
    });

    // routing: existuje další den pro tuto variantu?
    const routing = window.ROUTING.poDni[stav.den];
    const dalsiId = routing ? routing(stav) : null;
    const btnDalsiDen = $("btn-zaver-dalsi-den");
    // den se nedá zopakovat: „Hrát znovu“ je na konci dne jen po posledním dni
    $("btn-restart").classList.toggle("skryto", !!(dalsiId && window.DNY[dalsiId]));
    // na konci hry: report digitální stopy
    $("btn-report").classList.toggle("skryto", d.id !== 10);
    if (dalsiId && window.DNY[dalsiId]) {
      const nd = window.DNY[dalsiId];
      // název verze dne se nezobrazuje — prozrazoval by, jak se hráči dařilo
      btnDalsiDen.textContent = nd.id === 10 ? "Pokračovat" : `Pokračovat: Den ${nd.den}`;
      btnDalsiDen.classList.remove("skryto");
      btnDalsiDen.onclick = () => zacitDen(dalsiId);
      $("zaver-deny").textContent = "";
    } else {
      btnDalsiDen.classList.add("skryto");
      btnDalsiDen.onclick = null;
      $("zaver-deny").textContent = z.dalsiDen;
    }

    $("panel").classList.add("skryto");
    $("ukol-badge").classList.add("skryto");
    const pre = $("overlay-zaver");
    // závěr hry (den 10): místo běžné karty se otevře finále (js/finale.js)
    if (d.id === 10 && window.FINALE) { pre.classList.add("skryto"); window.FINALE.otevri(stav); }
    else pre.classList.remove("skryto");
    zkontrolujNotifikace();
    ulozHru();
  }

  // start nového dne (volá routing přes tlačítko v závěru)
  function zacitDen(denId) {
    if (window.FINALE) window.FINALE.zavri();
    stav.den = denId;
    stav.scenaIdx = 0;
    stav.stopaZacatekDne = stav.stopa;
    stav.baterie = Math.max(stav.baterie, 80); // přes noc se telefon nabil
    ukazBaterii();
    obnovZobrazeneSledujici();
    $("overlay-zaver").classList.add("skryto");
    ukazPanel();
    const d = dataDne();
    toast("🌅", stitekDne(d));
    zobrazScenu(0);
    zkontrolujNotifikace();
    ulozHru();
  }

  // ---------- aplikace ----------
  // komentáře k příspěvku (z volby, která příspěvek vytvořila); příspěvky
  // přežívají mezi dny, takže hledáme ve všech dnech i v katalogu dne 1
  function komentareKPostu(p) {
    let scena = null;
    for (const key of Object.keys(window.DNY)) {
      scena = window.DNY[key].sceny.find((x) => x.id === p._scenaId);
      if (scena) break;
    }
    const volba = scena && scena.volby.find((v) => v.id === p._volbaId);
    return volba ? (volba.komentar || []).map((k) => ({ uzivatel: k.uzivatel, text: k.text })) : [];
  }

  // ---------- George: peníze + malý obchod ----------
  const OBCHOD = [
    { skup: "Ozdoby do pokoje", id: "plysak", ikona: "🧸", nazev: "Plyšák", popis: "Hlídá pokoj, když nehraješ.", cena: 25 },
    { skup: "Ozdoby do pokoje", id: "rostlina", ikona: "🪴", nazev: "Rostlina", popis: "Ozdobí pokoj. Jen pro radost.", cena: 30 },
    { skup: "Ozdoby do pokoje", id: "ramecek", ikona: "🖼️", nazev: "Rámeček s fotkou", popis: "Rodinná fotka na zdi.", cena: 35 },
    { skup: "Ozdoby do pokoje", id: "retez", ikona: "💡", nazev: "Světelný řetěz", popis: "Teplá světýlka pod stropem.", cena: 45 },
    { skup: "Ozdoby do pokoje", id: "plakat", ikona: "🌟", nazev: "Plakát SPArK", popis: "Velká hvězda na zdi.", cena: 55 },
    { skup: "Ozdoby do pokoje", id: "lampa", ikona: "🔮", nazev: "Lávová lampa", popis: "Pomalu se vlní a hezky svítí.", cena: 70 },
    { skup: "Vychytávky", id: "powerbanka", ikona: "🔋", nazev: "Powerbanka", popis: "Okamžitě dobije polovinu baterie. Můžeš ho koupit opakovaně.", cena: 40, opakovane: true },
    { skup: "Vychytávky", id: "motiv", ikona: "🎨", nazev: "Neonový motiv telefonu", popis: "Barevnější vzhled telefonu.", cena: 60 },
    { skup: "Vychytávky", id: "hudbaplus", ikona: "🎹", nazev: "Hudba+", popis: "Odemkne v Hudbě náladu Neon.", cena: 80 }
  ];
  let nakupCeka = null;
  let nakupZprava = "";

  function provedNakup(p) {
    if (stav.georgeZustatek < p.cena) return;
    stav.georgeZustatek -= p.cena;
    stav.transakce.push({ novy: true, popis: "Nákup: " + p.nazev, castka: -p.cena, den: stitekDne(dataDne()) });
    if (p.id === "powerbanka") {
      stav.baterie = Math.min(100, stav.baterie + 50);
      ukazBaterii();
    } else {
      stav.nakupy.push(p.id);
    }
    ukazKulisu();
    if (p.id === "motiv") telefonPosli({ type: "motiv", zap: true });
    nakupCeka = null;
    nakupZprava = `Zakoupeno: ${p.nazev}. Zůstatek: ${stav.georgeZustatek} Kč.`;
    pip(880, 0.12, "triangle");
    ulozHru();
    renderGeorge();
  }

  function renderObchod(o) {
    const box = document.createElement("div");
    box.className = "gc-obchod";
    const h = document.createElement("h3");
    h.textContent = "Obchod";
    box.appendChild(h);
    if (nakupZprava) {
      const z = document.createElement("div");
      z.className = "gc-zprava";
      z.textContent = nakupZprava;
      box.appendChild(z);
    }
    let skupina = "";
    for (const p of OBCHOD) {
      if (p.skup !== skupina) {
        skupina = p.skup;
        const hs = document.createElement("div");
        hs.className = "gc-skupina";
        hs.textContent = skupina;
        box.appendChild(hs);
      }
      const koupeno = !p.opakovane && stav.nakupy.indexOf(p.id) >= 0;
      const r = document.createElement("div");
      r.className = "gc-polozka";
      const ik = document.createElement("span");
      ik.className = "gc-ikona";
      ik.textContent = p.ikona;
      const tx = document.createElement("span");
      tx.className = "gc-texty";
      const n = document.createElement("b");
      n.textContent = p.nazev;
      const pp = document.createElement("span");
      pp.textContent = p.popis;
      tx.appendChild(n);
      tx.appendChild(pp);
      const pravo = document.createElement("span");
      pravo.className = "gc-pravo";
      if (koupeno) {
        pravo.innerHTML = '<span class="gc-koupeno">Koupeno ✓</span>';
      } else if (nakupCeka === p.id) {
        const ano = document.createElement("button");
        ano.className = "gc-koupit potvrdit";
        ano.textContent = `Potvrdit −${p.cena} Kč`;
        ano.addEventListener("click", () => provedNakup(p));
        const ne = document.createElement("button");
        ne.className = "gc-zrusit";
        ne.textContent = "Zrušit";
        ne.addEventListener("click", () => { nakupCeka = null; renderGeorge(); });
        pravo.appendChild(ano);
        pravo.appendChild(ne);
      } else {
        const b = document.createElement("button");
        b.className = "gc-koupit";
        if (stav.georgeZustatek < p.cena) {
          b.disabled = true;
          b.textContent = `Chybí ${p.cena - stav.georgeZustatek} Kč`;
        } else {
          b.textContent = `Koupit · ${p.cena} Kč`;
          b.addEventListener("click", () => { nakupCeka = p.id; nakupZprava = ""; renderGeorge(); });
        }
        pravo.appendChild(b);
      }
      r.appendChild(ik);
      r.appendChild(tx);
      r.appendChild(pravo);
      box.appendChild(r);
    }
    o.appendChild(box);
  }

  function ukazKulisu() {
    const k = $("kulisa");
    if (k) k.classList.toggle("skryto", !(stav && stav.nakupy.indexOf("rostlina") >= 0));
    document.querySelectorAll("#ozdoby [data-id]").forEach((el) => {
      el.classList.toggle("skryto", !(stav && stav.nakupy.indexOf(el.dataset.id) >= 0));
    });
  }

  function renderGeorge() {
    const o = $("app-obsah");
    o.innerHTML = "";
    const karta = document.createElement("div");
    karta.className = "gc-zustatek";
    karta.innerHTML = `<div class="popis">Zůstatek</div><div class="castka"></div>`;
    karta.querySelector(".castka").textContent = stav.georgeZustatek + " Kč";
    o.appendChild(karta);

    renderObchod(o);

    const seznam = document.createElement("div");
    seznam.className = "gc-transakce";
    for (const t of stav.transakce.slice().reverse()) {
      const r = document.createElement("div");
      r.className = "gc-radek";
      const plus = t.castka >= 0;
      r.innerHTML = `
        <span><span class="popis-tx"></span><span class="datum"></span></span>
        <span class="castka ${plus ? "plus" : "minus"}"></span>`;
      r.querySelector(".popis-tx").textContent = t.popis;
      r.querySelector(".datum").textContent = t.den;
      r.querySelector(".castka").textContent =
        (plus ? "+" : "") + t.castka + " Kč";
      seznam.appendChild(r);
    }
    o.appendChild(seznam);
  }

  function renderPlaceholder(app) {
    const placeholderY = {
      hudba:     { ikona: "🎵", nazev: "Hudba", text: "Hudební knihovna s novými beaty. Připravujeme." },
      zpravy:    { ikona: "💬", nazev: "Zprávy", text: "Schránka zpráv od sledujících. Připravujeme." },
      hry:       { ikona: "🎮", nazev: "Hry", text: "Chytlavé hry na přestávky. Připravujeme." },
      nastaveni: { ikona: "⚙️", nazev: "Nastavení", text: "Soukromí, vzhled a oznámení. Připravujeme." }
    };
    const p = placeholderY[app] || { ikona: "📱", nazev: "Aplikace", text: "Již brzy." };
    const o = $("app-obsah");
    o.innerHTML = "";
    const div = document.createElement("div");
    div.className = "ap-placeholder";
    div.innerHTML = `<span class="velike">${p.ikona}</span><h3></h3><p></p>`;
    div.querySelector("h3").textContent = p.nazev;
    div.querySelector("p").textContent = p.text + " (placeholder dema)";
    o.appendChild(div);
  }

  // ---------- Hudba: nálady (generované, bez souborů) ----------
  function renderHudba() {
    const o = $("app-obsah");
    o.innerHTML = "";
    const nalady = dostupneNalady();

    const hlava = document.createElement("div");
    hlava.className = "hud-hlava";
    hlava.innerHTML = `<span class="hud-cover-velike">🎧</span>
      <div><b>ZVUKOVÁ ATMOSFÉRA</b><span id="hud-popis"></span><span id="hud-bat"></span></div>`;
    hlava.querySelector("#hud-popis").textContent = "Pusť si náladu k tvoření. Hudba stojí 1 % baterie za minutu.";
    o.appendChild(hlava);

    const seznam = document.createElement("div");
    seznam.className = "hud-seznam";
    for (const n of nalady) {
      const hraje = stav._hudba === n.id;
      const r = document.createElement("div");
      r.className = "hud-skladba" + (hraje ? " hraje" : "");
      r.setAttribute("role", "button");
      r.tabIndex = 0;
      const cover = document.createElement("span");
      cover.className = "hud-cover";
      cover.textContent = n.emoji;
      const info = document.createElement("span");
      info.className = "hud-info";
      const tit = document.createElement("b");
      tit.textContent = n.title;
      const aut = document.createElement("span");
      aut.textContent = n.autor;
      info.appendChild(tit);
      info.appendChild(aut);
      const pravo = document.createElement("span");
      pravo.className = "hud-pravo";
      pravo.innerHTML = hraje
        ? '<span class="hud-ekv"><i></i><i></i><i></i></span><span class="hud-doba">hraje</span>'
        : '<span class="hud-play">▶</span>';
      r.appendChild(cover);
      r.appendChild(info);
      r.appendChild(pravo);
      const klik = () => {
        if (hraje) {
          stopHudba();
          autoVypnuto = true;
          stav._hudba = null;
        } else if (baterieVybita()) {
          toast("🪫", "Baterie je vybitá. Hudba jde pustit, až se telefon nabije.");
          return;
        } else {
          stav._hudba = n.id;
          hrajNaladu(n);
          toast("🎵", "Hraje: " + n.title);
        }
        renderHudba();
        ulozHru();
      };
      r.addEventListener("click", klik);
      r.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); klik(); }
      });
      seznam.appendChild(r);
    }
    o.appendChild(seznam);

    const paticka = document.createElement("div");
    paticka.className = "hud-paticka";
    const nal = NALADY.find((n) => n.id === stav._hudba);
    paticka.textContent = nal ? "Hraje: " + nal.title : (autoHudbaBezi() ? "Na pozadí hraje automatická hudba. Klepni na náladu a vybereš si vlastní." : "Klepni na náladu. Dalším klepnutím ji zastavíš.");
    o.appendChild(paticka);
    if (nal) {
      const stop = document.createElement("button");
      stop.className = "tlacitko-seda hud-stop";
      stop.textContent = "■ Zastavit hudbu";
      stop.addEventListener("click", () => {
        stopHudba();
        autoVypnuto = true;
        stav._hudba = null;
        renderHudba();
        ulozHru();
      });
      o.appendChild(stop);
    }
    ukazBaterii();
  }

  // ---------- Hry: mini-hra „Lajky déšť" ----------
  let hraTimery = [];
  function stopHry() {
    hraTimery.forEach((t) => clearInterval(t));
    hraTimery = [];
    // druhou mini-hru („Troll lovec“) ticho ukliď — přerušený běh se odměňuje ne
    if (window.MINIHRA2 && typeof window.MINIHRA2.ukonci === "function") {
      try { window.MINIHRA2.ukonci(); } catch (e) { /* hotová jako hotová */ }
    }
  }

  function renderHry() {
    stopHry();
    const o = $("app-obsah");
    o.innerHTML = "";
    const mg = window.MINIGRA || {
      nazev: "Hry", popis: "", trvaSekund: 15, odmenaNaBod: 40, maxOdmena: 3
    };
    const uvod = document.createElement("div");
    uvod.className = "hry-uvod";
    uvod.innerHTML = `<span class="velike">💗</span>
      <h3 class="hry-nazev"></h3>
      <p class="hry-popis"></p>
      <div class="hry-best"></div>
      <button class="tlacitko-zelene hry-start">HRÁT</button>`;
    uvod.querySelector(".hry-nazev").textContent = mg.nazev;
    uvod.querySelector(".hry-popis").textContent = mg.popis;
    uvod.querySelector(".hry-best").textContent =
      stav._nejlepsiSkore > 0 ? `Tvoje nejlepší skóre: ${stav._nejlepsiSkore}` : "Poprvé? Drž prst připraven.";
    uvod.querySelector(".hry-start").addEventListener("click", () => {
      pip(660, 0.08, "triangle");
      spustHru();
    });
    o.appendChild(uvod);

    // druhá mini-hra „Troll lovec“ (js/minihry.js → window.MINIHRA2)
    const m2 = window.MINIHRA2;
    if (m2 && typeof m2.spust === "function") {
      const uvod2 = document.createElement("div");
      uvod2.className = "hry-uvod";
      uvod2.innerHTML = `<span class="velike">👺</span>
        <h3 class="hry-nazev"></h3>
        <p class="hry-popis"></p>
        <div class="hry-best"></div>
        <button class="tlacitko-zelene hry-start">HRÁT</button>`;
      uvod2.querySelector(".hry-nazev").textContent = m2.nazev;
      uvod2.querySelector(".hry-popis").textContent = m2.popis;
      uvod2.querySelector(".hry-best").textContent =
        stav._nejlepsiSkore2 > 0
          ? `Tvoje nejlepší skóre: ${stav._nejlepsiSkore2}`
          : "Poprvé? Trollové nevyskakují sami od sebe.";
      uvod2.querySelector(".hry-start").addEventListener("click", () => {
        pip(660, 0.08, "triangle");
        spustHru2();
      });
      o.appendChild(uvod2);
    }
  }

  // ---------- Hry: druhá mini-hra „Troll lovec“ (MINIHRA2) ----------
  function spustHru2() {
    stopHry();
    const o = $("app-obsah");
    o.innerHTML = "";
    const m2 = window.MINIHRA2;
    if (!m2 || typeof m2.spust !== "function") { renderHry(); return; }

    const platno = document.createElement("div");
    platno.className = "hry-platno";
    o.appendChild(platno);

    // odměnu počítá engine stejně jako u MINIGRA; při přerušeném běhu
    // MINIHRA2 onKonec nevolá → odměna se nedopíše (kontrakt minihry.js)
    m2.spust(platno, stav, (skore) => doHra2Koniec(skore));
  }

  function doHra2Koniec(skore) {
    const o = $("app-obsah");
    if (!o || !stav) return;
    const m2 = window.MINIHRA2;
    if (!m2) return;

    const key = m2.stavKlic || "_nejlepsiSkore2";
    const bylNejlepsi = skore > (stav[key] || 0);
    if (bylNejlepsi) stav[key] = skore;

    const odmena = Math.min(m2.maxOdmena, Math.floor(skore / m2.odmenaNaBod));
    if (odmena > 0) {
      stav.sledujici += odmena;
    }

    o.innerHTML = "";
    const konec = document.createElement("div");
    konec.className = "hry-konec";
    konec.innerHTML = `<span class="velike">${bylNejlepsi ? "🏆" : "👺"}</span>
      <h3 class="hry-vysledek"></h3>
      <p class="hry-best"></p>
      <div class="hry-odmena"></div>
      <button class="tlacitko-zelene hry-start">Hrát znovu</button>`;
    konec.querySelector(".hry-vysledek").textContent =
      bylNejlepsi ? `Nové nejlepší skóre: ${skore}!` : `Skóre: ${skore} chycených trollů`;
    konec.querySelector(".hry-best").textContent =
      `Nejlepší skóre: ${stav[key]} · Odměna od ${m2.odmenaNaBod} bodů`;
    const odmenaEl = konec.querySelector(".hry-odmena");
    if (odmena > 0) {
      odmenaEl.textContent = `Odměna za hru se připíše na tvůj profil.`;
      pip(880, 0.12);
    } else {
      odmenaEl.textContent = "Tentokrát bez odměny — zpět do toho!";
    }
    konec.querySelector(".hry-start").addEventListener("click", () => spustHru2());
    o.appendChild(konec);

    if (odmena > 0) zkontrolujNotifikace();
    ulozHru();
  }

  function spustHru() {
    stopHry();
    const o = $("app-obsah");
    o.innerHTML = "";
    const mg = window.MINIGRA;

    const platno = document.createElement("div");
    platno.className = "hry-platno";
    platno.innerHTML = `<div class="hry-hud">
        <span class="hry-skore-radek">💗 <b id="hry-skore">0</b></span>
        <span id="hry-cas">${mg.trvaSekund}s</span>
      </div>`;
    o.appendChild(platno);

    let skore = 0;
    let zbyva = mg.trvaSekund;

    const spawn = setInterval(() => {
      const srdcko = document.createElement("span");
      srdcko.className = "hry-srdcko";
      srdcko.textContent = "❤️";
      srdcko.style.left = (4 + Math.random() * 82) + "%";
      srdcko.style.animationDuration = (2.2 + Math.random() * 1.1).toFixed(2) + "s";
      srdcko.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        if (srdcko.classList.contains("pryc")) return;
        skore++;
        const sEl = $("hry-skore");
        if (sEl) sEl.textContent = skore;
        pip(600 + Math.random() * 400, 0.05, "triangle", 0.09);
        srdcko.classList.add("pryc");
        setTimeout(() => srdcko.remove(), 180);
      });
      srdcko.addEventListener("animationend", () => srdcko.remove());
      platno.appendChild(srdcko);
    }, 480);

    const tik = setInterval(() => {
      zbyva--;
      const casEl = $("hry-cas");
      if (casEl) casEl.textContent = zbyva + "s";
      if (zbyva <= 0) {
        clearInterval(spawn);
        clearInterval(tik);
        doHraKoniec(skore);
      }
    }, 1000);

    hraTimery = [spawn, tik];
  }

  function doHraKoniec(skore) {
    hraTimery = [];
    const o = $("app-obsah");
    if (!o || !stav) return;
    const mg = window.MINIGRA;

    const bylNejlepsi = skore > (stav._nejlepsiSkore || 0);
    if (bylNejlepsi) stav._nejlepsiSkore = skore;

    // odměna: +1 sledující za odmenaNaBod bodů, max maxOdmena (cap kvůli routingu)
    const odmena = Math.min(mg.maxOdmena, Math.floor(skore / mg.odmenaNaBod));
    if (odmena > 0) {
      stav.sledujici += odmena;
    }

    o.innerHTML = "";
    const konec = document.createElement("div");
    konec.className = "hry-konec";
    konec.innerHTML = `<span class="velike">${bylNejlepsi ? "🏆" : "💗"}</span>
      <h3 class="hry-vysledek"></h3>
      <p class="hry-best"></p>
      <div class="hry-odmena"></div>
      <button class="tlacitko-zelene hry-start">Hrát znovu</button>`;
    konec.querySelector(".hry-vysledek").textContent =
      bylNejlepsi ? `Nové nejlepší skóre: ${skore}!` : `Skóre: ${skore} chycených srdíček`;
    konec.querySelector(".hry-best").textContent =
      `Nejlepší skóre: ${stav._nejlepsiSkore} · Odměna od ${mg.odmenaNaBod} bodů`;
    const odmenaEl = konec.querySelector(".hry-odmena");
    if (odmena > 0) {
      odmenaEl.textContent = `Odměna za hru se připíše na tvůj profil.`;
      pip(880, 0.12);
    } else {
      odmenaEl.textContent = "Tentokrát bez odměny — zpět do toho!";
    }
    konec.querySelector(".hry-start").addEventListener("click", () => spustHru());
    o.appendChild(konec);

    if (odmena > 0) zkontrolujNotifikace();
    ulozHru();
  }

  // ---------- Nastavení: fungující přepínače ----------
  function renderNastaveni() {
    const o = $("app-obsah");
    o.innerHTML = "";

    const karta = document.createElement("div");
    karta.className = "nst-karta";

    function radek(popis, vpopis, zapnuto, preload) {
      const r = document.createElement("div");
      r.className = "nst-radek";
      const texty = document.createElement("div");
      const p = document.createElement("div");
      p.className = "nst-popis";
      p.textContent = popis;
      const v = document.createElement("div");
      v.className = "nst-vpopis";
      v.textContent = vpopis;
      texty.appendChild(p);
      texty.appendChild(v);
      const prepinac = document.createElement("button");
      prepinac.className = "prepinac" + (zapnuto ? " zap" : "");
      prepinac.setAttribute("aria-pressed", zapnuto ? "true" : "false");
      prepinac.setAttribute("aria-label", popis);
      prepinac.addEventListener("click", () => {
        preload();
        const novyZap = prepinac.classList.toggle("zap");
        prepinac.setAttribute("aria-pressed", novyZap ? "true" : "false");
        ulozHru();
      });
      r.appendChild(texty);
      r.appendChild(prepinac);
      return r;
    }

    karta.appendChild(radek(
      "Zvukové efekty",
      "Pípnutí tlačítek, fotoaparátu a oznámení. Hudbu ovládáš zvlášť.",
      prefs.zvuk,
      () => {
        prefs.zvuk = !prefs.zvuk;
        ulozPrefs();
        telefonPosli({ type: "zvuk", zap: prefs.zvuk });
        if (prefs.zvuk) { pip(660, 0.1); autoHudbaStart(); }
      }
    ));
    const zar = document.createElement("div");
    zar.className = "nst-radek";
    zar.innerHTML = '<div><div class="nst-popis">Zařízení</div><div class="nst-vpopis">Hra se přizpůsobí zařízení.</div></div>';
    const zb = document.createElement("div");
    zb.className = "nst-zarizeni";
    [["telefon", "📱 Telefon"], ["pc", "🖥️ Počítač"]].forEach(([id, txt]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "nst-zar" + (prefs.zarizeni === id ? " vybrano" : "");
      b.textContent = txt;
      b.addEventListener("click", () => {
        nastavZarizeni(id);
        zb.querySelectorAll(".nst-zar").forEach((x) => x.classList.toggle("vybrano", x === b));
      });
      zb.appendChild(b);
    });
    zar.appendChild(zb);
    karta.appendChild(zar);
    if (stav) {
      karta.appendChild(radek(
        "Vždy večer",
        "Pokoj zůstane ve večerním světle i přes den.",
        stav._nastaveni.vecerForce,
        () => {
          stav._nastaveni.vecerForce = !stav._nastaveni.vecerForce;
          const scena = dataDne().sceny[stav.scenaIdx];
          if (scena) nastavPodne(scena.cas);
        }
      ));
    }
    o.appendChild(karta);

    const jak = document.createElement("button");
    jak.className = "tlacitko-seda nst-jak";
    jak.textContent = "❓ Jak hrát";
    jak.addEventListener("click", () => {
      zavriApp();
      if (stav) {
        otevriTelefon();
        setTimeout(() => telefonPosli({ type: "tutorial-otevri" }), 350);
      } else {
        otevriJak();
      }
    });
    o.appendChild(jak);

    const sekce = document.createElement("div");
    sekce.className = "nst-sekce";
    sekce.innerHTML = `<h3>O hře</h3>
      <p>SPArK: sedm dní na síti. Postup se ukládá v prohlížeči.</p>
      <p>Novou hru začneš v hlavním menu. Starý postup se přepíše až po potvrzení.</p>`;
    o.appendChild(sekce);
  }

  const NAZWY_APP = {
    sparkgram: "Sparkgram",
    george: "George",
    hudba: "Hudba",
    zpravy: "Zprávy",
    hry: "Hry",
    nastaveni: "Nastavení"
  };

  function otevriApp(app) {
    stopHry(); // rozjedenou mini-hru při přepnutí aplikace ukonči
    $("app-nazev").textContent = NAZWY_APP[app] || app;
    // z hlavního menu (úvod má z-index 50) musí být překrytí nad ním
    $("app-prekryti").style.zIndex = $("uvod").classList.contains("skryto") ? "" : "60";
    if (app === "george") {
      nakupCeka = null;
      nakupZprava = "";
      renderGeorge();
      stav.transakce.forEach((t) => delete t.novy);
    }
    else if (app === "hudba") renderHudba();
    else if (app === "hry") renderHry();
    else if (app === "nastaveni") renderNastaveni();
    else renderPlaceholder(app);
    zrusZavirani($("app-prekryti"));
    $("app-prekryti").classList.remove("skryto");
  }

  // Zavření „bublinou“: okno se nejdřív zmenší zpět k místu, odkud vyjelo, pak se skryje.
  // Animace hru nikdy nezdrží (pojistka časovačem) a reaguje na rychlé otevření zpět.
  function schovejBublinou(el) {
    if (!el || el.classList.contains("skryto") || el.classList.contains("zavira-bub")) return;
    el.classList.add("zavira-bub");
    el._bubTimer = setTimeout(() => {
      el.classList.add("skryto");
      el.classList.remove("zavira-bub");
    }, 240);
  }
  function ukazPanel() { zrusZavirani($("panel")); $("panel").classList.remove("skryto"); }
  function zrusZavirani(el) {
    if (!el) return;
    clearTimeout(el._bubTimer);
    el.classList.remove("zavira-bub");
  }

  function zavriApp() {
    stopHry(); // ukonči případnou rozjetou hru
    schovejBublinou($("app-prekryti"));
  }

  // ---------- telefon (kolegova aplikace v iframe), menu, úkol ----------
  // text Úkolu: oznámení z telefonu + kam jít + co udělat
  const KDE_JIT = { kamera: "📷 Fotoaparát", chat: "💬 Zprávy", komentar: "📸 Sparkgram, komentáře", panel: "📸 Sparkgram" };
  function textUkolu(scena, d) {
    d = d || {};
    const oznameni = d.banner && d.banner.text ? d.banner.text : scena.nazev;
    let kde = KDE_JIT[d.typ] || "📱 Telefon";
    if (d.typ === "chat" && d.od) kde = `💬 Zprávy, konverzace s ${d.od}`;
    if (d.typ === "panel" && d.app === "zpravy") kde = "💬 Zprávy";
    if (d.typ === "panel" && d.app === "sparkbook") kde = "📘 SparkBook";
    if (d.typ === "panel" && d.app === "snapspark") kde = "👻 SnapSpark";
    return `🔔 ${oznameni}
Kam jít: ${kde} (klepni na oznámení nebo v Kalendáři na dnešní úkol)
Co udělat: ${scena.ukol}`;
  }

  // den 1: oznámení z telefonu se zapíše do Úkolu
  function ukolZTelefonu(d) {
    if (!stav || stav.den !== 1 || stav.den1Hotovo) return;
    $("panel-nazev").textContent = d.nazev || "";
    if (d.cas) $("panel-cas").textContent = d.cas;
    $("panel-text").textContent = `🔔 ${d.text}
Kam jít: ${d.kde} (klepni na oznámení nebo v Kalendáři na dnešní úkol)
Co udělat: ${d.co}`;
    $("lihta-ukol").textContent = `${stitekDne(dataDne())} · ${d.nazev}`;
    aktualizujListu();
    hudbaPodleCasti();
    $("telefon-fab").classList.add("novy-ukol");
  }

  // dny 2–7 se hrají v telefonu; den 1 má vlastní průběh a závěr (den 10) zůstává v pokoji
  function jeTelefonniDen() {
    return !!stav && stav.den !== 1 && stav.den !== 10;
  }

  // balíček aktuální scény pro telefon (text voleb a příspěvky, které hráč uvidí; žádné dopady)
  function scenaProTelefon() {
    if (!stav || stav.mode !== "scena" || !jeTelefonniDen()) return null;
    const sc = dataDne().sceny[stav.scenaIdx];
    if (!sc) return null;
    return {
      id: sc.id, cas: sc.cas, nazev: sc.nazev, ukol: sc.ukol,
      text: typeof sc.text === "function" ? sc.text(stav) : sc.text,
      volby: sc.volby.map((v) => ({
        id: v.id, text: v.text,
        post: v.post ? { emoji: v.post.emoji, caption: v.post.caption } : null
      }))
    };
  }

  // plán dne pro aplikaci Úkoly v telefonu (jen čas, název a úkol; žádné dopady)
  function denPlanProTelefon() {
    if (!jeTelefonniDen()) return null;
    const dd = dataDne();
    return {
      den: dd.den, idx: stav.scenaIdx,
      hotovoAkt: stav.mode === "reakce",
      konec: stav.mode === "zaver",
      polozky: dd.sceny.map((s) => ({ id: s.id, cas: s.cas, nazev: s.nazev, ukol: s.ukol }))
    };
  }

  // volba z telefonu: stejné zpracování jako klepnutí na volbu v pokoji
  function scenaVolbaZTelefonu(d) {
    if (!stav || stav.mode !== "scena") return;
    const sc = dataDne().sceny[stav.scenaIdx];
    if (!sc || sc.id !== d.id) return;
    const v = sc.volby.find((x) => x.id === d.volba);
    if (!v) return;
    zvol(v, null);
    // výsledek se ukáže přímo v telefonu; dál se jde tlačítkem (zprávou „scena-dal")
    telefonPosli({
      type: "scena-vysledek", id: sc.id, nazev: sc.nazev, vysledek: v.vysledek,
      komentar: (v.komentar || []).map((k) => ({ uzivatel: k.uzivatel, text: k.text })),
      posledni: stav.scenaIdx + 1 >= dataDne().sceny.length
    });
    syncTelefon();
  }

  // hráč v telefonu potvrdil výsledek: příští úkol, nebo konec dne
  function scenaDalZTelefonu() {
    if (!stav || stav.mode !== "reakce") return;
    dalsi();
    if (stav.mode === "zaver") zavriTelefon();
  }

  function telefonPosli(msg) {
    const okno = $("telefon-okno");
    if (okno && okno.contentWindow) {
      okno.contentWindow.postMessage(Object.assign({ spark: 1 }, msg), "*");
    }
  }

  // stav hry → telefon (jen to, co hráč smí vidět: zpožděný počet sledujících,
  // příspěvky s komentáři a zprávy; žádné dopady)
  function syncTelefon() {
    if (!stav) return;
    const scena = (dataDne().sceny[stav.scenaIdx] || {});
    telefonPosli({
      type: "sync",
      mode: stav.den1Hotovo ? "volny" : "den1",
      zvuk: prefs.zvuk,
      baterie: stav.baterie,
      tutorial: !prefs.tutorialHotovy,
      motivNeon: stav.nakupy.indexOf("motiv") >= 0,
      jmeno: stav.jmeno,
      vzhled: stav.vzhled === "holka" ? "holka" : "kluk",
      denCislo: Math.min(7, dataDne().den || 1),   // 1–7 pro Sparkbook a SnapSpark
      sledujici: stav.sledujiciZobr,
      cas: scena.cas,
      posty: stav.posty.filter((p) => !p._den1).map((p) => ({
        emoji: p.emoji, caption: p.caption, komentare: komentareKPostu(p), den: p._denZobr
      })),
      zpravy: zpravyViditelne().map((z) => ({ od: z.od, text: z.text })),
      snapshot: stav.telefon || null,
      scena: scenaProTelefon(),
      denPlan: denPlanProTelefon()
    });
  }

  let telTimer = null;

  function otevriTelefon() {
    if (!stav) return;
    const t = $("telefon");
    // už otevřený telefon se znovu neanimuje
    const otevreny = !t.classList.contains("skryto") && !t.classList.contains("zavira");
    if (!otevreny) {
      clearTimeout(telTimer);
      t.classList.remove("skryto", "zavira");
      t.classList.add("otevira");
      telTimer = setTimeout(() => t.classList.remove("otevira"), 340);
    }
    $("telefon-fab").classList.remove("novy-ukol");
    syncTelefon();
    ukazBaterii();
    // otevřením telefonu se zprávy označí jako přečtené
    stav._zpravyPrectene = zpravyViditelne().map((z) => z.id);
    const badge = $("ap-zpravy-badge");
    if (badge) badge.classList.add("skryto");
  }

  function zavriTelefon() {
    const t = $("telefon");
    clearTimeout(telTimer);
    t.classList.remove("otevira");
    t.classList.add("zavira");
    // animace nikdy nezablokuje hru: po ní (nebo po pojistce) se telefon skryje
    telTimer = setTimeout(() => {
      t.classList.add("skryto");
      t.classList.remove("zavira");
    }, 230);
    // po dohrání dne 1 v telefonu pokračuje večerní scéna
    if (stav && stav.den === 1 && stav.den1Hotovo && stav.scenaIdx === 0 && stav.mode === "scena") {
      dalsi();
    }
  }

  // telefon poslal rozhodnutí dne 1: dopady spočítá hra, hráč je neuvidí
  function dokonciDen1(d) {
    if (stav.den1Hotovo) return;
    for (const pick of d.picks || []) {
      const v = (window.DEN1_KATALOG[pick.m] || {})[pick.v];
      if (v) aplikujDopad(v, { den: 1, scenaId: v._scenaId, den1: true });
    }
    stav.den1Hotovo = true;
    stav.telefon = d.snapshot || null;
    ulozHru();
  }

  window.addEventListener("message", (e) => {
    const okno = $("telefon-okno");
    if (!okno || e.source !== okno.contentWindow) return;
    const d = e.data;
    if (!d || !d.spark) return;
    if (d.type === "ready") syncTelefon();
    else if (d.type === "zavrit") zavriTelefon();
    else if (d.type === "otevriApp") otevriApp(d.app);
    else if (d.type === "den1-hotovo") dokonciDen1(d);
    else if (d.type === "scena-volba") scenaVolbaZTelefonu(d);
    else if (d.type === "scena-dal") scenaDalZTelefonu();
    else if (d.type === "ukol") ukolZTelefonu(d);
    else if (d.type === "zvuk") { prefs.zvuk = !!d.zap; ulozPrefs(); }
    else if (d.type === "tutorial-hotovo") { prefs.tutorialHotovy = true; ulozPrefs(); }
    else if (d.type === "fan-blok") {
      stav.telefon = Object.assign(stav.telefon || {}, { fanBlokovan: true });
      ulozHru();
    }
  });

  function otevriMenu() {
    if (!stav) return;
    const d = dataDne();
    $("menu-info").textContent =
      `${stitekDne(d)} · ${stav.jmeno}`;
    zrusZavirani($("menu"));
    $("menu").classList.remove("skryto");
  }

  function zavriMenu() {
    schovejBublinou($("menu"));
  }

  // Úkol se vždy dá najít: panel s aktuálním úkolem se ukáže (i když ho hráč předtím schoval)
  function ukazUkol() {
    if (!stav || stav.mode === "zaver") return;
    ukazPanel();
    $("ukol-badge").classList.add("skryto");
  }

  // Přepne viditelnost panelu úkolu; badge připomíná, že panel je schovaný.
  function prepinUkol() {
    if (!stav || stav.mode === "zaver") return;
    const panel = $("panel");
    const bylSkryty = panel.classList.contains("skryto") || panel.classList.contains("zavira-bub");
    if (bylSkryty) { zrusZavirani(panel); panel.classList.remove("skryto"); }
    else schovejBublinou(panel);
    $("ukol-badge").classList.toggle("skryto", bylSkryty);
  }

  // ---------- start / pokračování / restart ----------
  function zobrazHerniUI() {
    $("uvod").classList.add("skryto");
    $("lihta").classList.remove("skryto");
    ukazPanel();
    $("dock").classList.remove("skryto");
    document.body.classList.add("hra");
    aplikujVzhled();
    $("telefon-fab").classList.remove("skryto");
    $("lihta-jmeno").textContent = stav.jmeno;
    ukazKulisu();
    ukazBaterii();
    aktualizujListu();
    autoHudbaStart();
  }

  // ---------- prolog a návod se šipkami ----------
  const PROLOG = [
    ["Jsi Sparky", "Dnes ráno máš na telefonu nový profil na Sparkgramu. Všichni kolem tam něco sdílejí. Teď je řada na tobě."],
    ["Sedm dní", "Čeká tě sedm dní. Každý den přinese pár rozhodnutí: co poslat, komu odpovědět, na co kliknout."],
    ["Nic se nehodnotí hned", "Hra ti neřekne, jestli jsi vybral dobře. Až na konci uvidíš, co po sobě na síti zůstalo."],
    ["Vybírej po svém", "Nespěchej a vol tak, jak bys to udělal doopravdy. Teď ti ukážu, kde co je."]
  ];
  const NAVOD = [
    { cil: "#panel", text: "Tady se píše, co se děje. Přečti si text a vyber, co uděláš." },
    { cil: '.ikona[data-dok="ukol"]', text: "Úkol: tady si připomeneš, co máš dnes udělat." },
    { cil: '.ikona[data-dok="telefon"]', text: "Telefon: foť, piš zprávy a čti komentáře. Pod ikonou vidíš baterii." },
    { cil: '.ikona[data-dok="menu"]', text: "Menu: nastavení, zvuk a návrat do hlavního menu." },
    { cil: "#toasty", ukazka: true, text: "Nahoře vyskočí oznámení: nová zpráva, nová scéna nebo upozornění na baterii. Takhle vypadá zkušební oznámení. Klepnutím na skutečné oznámení se otevře to, co přišlo." }
  ];
  let prologIdx = 0, navodIdx = 0, poNavodu = null;

  function ukazProlog(dal) {
    poNavodu = dal;
    prologIdx = 0;
    $("prolog").classList.remove("skryto");
    vykresliProlog();
  }
  function vykresliProlog() {
    const p = PROLOG[prologIdx];
    $("prolog-nadpis").textContent = p[0];
    $("prolog-text").textContent = p[1];
    $("prolog-tecky").innerHTML = PROLOG.map((_, i) => `<i class="${i === prologIdx ? "on" : ""}"></i>`).join("");
    $("prolog-dal").textContent = prologIdx === PROLOG.length - 1 ? "Ukaž mi to" : "Dál";
  }
  function konecProlog() {
    $("prolog").classList.add("skryto");
    const dal = poNavodu; poNavodu = null;
    if (dal) dal();
  }
  let navodToast = null;
  function uklidNavodToast() {
    if (!navodToast) return;
    const t = navodToast; navodToast = null;
    t.classList.add("odchaz");
    setTimeout(() => {
      if (t.parentNode) t.parentNode.removeChild(t);
      const i = toastFronta.indexOf(t);
      if (i >= 0) toastFronta.splice(i, 1);
    }, 260);
  }
  function ukazNavod() {
    navodIdx = 0;
    $("navod").classList.remove("skryto");
    vykresliNavod();
  }
  function vykresliNavod() {
    const k = NAVOD[navodIdx];
    if (k.ukazka && !navodToast) {
      // zkušební oznámení: skutečný toast, ať hráč vidí, jak oznámení vypadá
      toastFronta.splice(0).forEach(t => { if (t.parentNode) t.parentNode.removeChild(t); });   // ať je zkušební oznámení nahoře samo
      navodToast = toast("🔔", "Sparkgram: Nová zpráva od Báry", null, true);
      toastFronta.length = 0; toastFronta.push(navodToast);
      // oznámení při vjezdu mění polohu: zvýraznění ho krátce sleduje
      let n = 0;
      const sled = setInterval(() => {
        if (++n > 8 || !navodToast || $("navod").classList.contains("skryto") || !NAVOD[navodIdx].ukazka) { clearInterval(sled); return; }
        vykresliNavod();
      }, 100);
    } else if (!k.ukazka) uklidNavodToast();
    const el = document.querySelector(k.cil);
    const sv = $("navod-sv"), sip = $("navod-sipka"), bub = $("navod-bublina");
    $("navod-krok").textContent = `${navodIdx + 1} / ${NAVOD.length}`;
    $("navod-text").textContent = k.text;
    $("navod-dal").textContent = navodIdx === NAVOD.length - 1 ? "Hotovo" : "Dál";
    const W = window.innerWidth, H = window.innerHeight;
    let r = el ? el.getBoundingClientRect() : null;
    // prázdný box oznámení nemá výšku: zvýrazni místo, kde se oznámení objeví
    if (el && el.id === "toasty" && navodToast && navodToast.parentNode) {
      r = navodToast.getBoundingClientRect();   // zvýrazni zkušební oznámení
    } else if (el && el.id === "toasty" && (!r.width || !r.height)) {
      const sr = $("stage").getBoundingClientRect();
      const w = Math.min(300, sr.width - 20);
      r = { left: sr.left + 10, top: sr.top + 66, width: w, height: 54, right: sr.left + 10 + w, bottom: sr.top + 120 };
    }
    if (!r || !r.width) { sv.style.display = "none"; sip.style.display = "none"; bub.style.top = "40%"; bub.style.left = (W - bub.offsetWidth) / 2 + "px"; return; }
    const pad = 6;
    sv.style.display = "block";
    sv.style.left = r.left - pad + "px"; sv.style.top = r.top - pad + "px";
    sv.style.width = r.width + pad * 2 + "px"; sv.style.height = r.height + pad * 2 + "px";
    const dole = r.top + r.height / 2 > H / 2;       // cíl dole → bublina nad ním, šipka dolů
    sip.style.display = "block";
    sip.textContent = dole ? "⬇" : "⬆";
    sip.style.left = r.left + r.width / 2 - 18 + "px";
    sip.style.top = dole ? r.top - pad - 44 + "px" : r.bottom + pad + 4 + "px";
    const bw = Math.min(300, W - 24);
    bub.style.width = bw + "px";
    bub.style.left = Math.max(12, Math.min(W - bw - 12, r.left + r.width / 2 - bw / 2)) + "px";
    const bh = bub.offsetHeight;
    bub.style.top = Math.max(8, dole ? r.top - pad - 44 - bh - 6 : r.bottom + pad + 48) + "px";
  }
  function dalNavod() {
    if (navodIdx < NAVOD.length - 1) { navodIdx++; vykresliNavod(); } else konecNavod();
  }
  function konecNavod() {
    uklidNavodToast();
    $("navod").classList.add("skryto");
    prefs.uvodHotovy = true; ulozPrefs();
  }
  function zacniHruSUvodem() {
    // dvojklik / dvojité Enter: hra už běží, nebo se právě ukazuje prolog
    if (stav || !$("prolog").classList.contains("skryto")) return;
    if (prefs.uvodHotovy) { startHry(); return; }
    ukazProlog(() => { startHry(); setTimeout(ukazNavod, 400); });
  }

  function startHry() {
    autoVypnuto = false;
    const zadane = $("input-jmeno").value.trim();
    const jmeno = zadane.length ? zadane : "Sparky";
    stav = novyStav(jmeno);
    zobrazHerniUI();
    zobrazScenu(0);
    toast("👋", `Vítej na Sparkgramu, ${jmeno}!`);
    zkontrolujNotifikace();
    ulozHru();
  }

  // doplní výchozí hodnoty do uložené hry ze starší verze
  function opravStav(s) {
    if (s.vzhled !== "holka") s.vzhled = "kluk";
    s._zpravyPrectene = s._zpravyPrectene || [];
    s._zpravyVidenoPocet = s._zpravyVidenoPocet || 0;
    s._nastaveni = Object.assign({ vecerForce: false }, s._nastaveni);
    if (typeof s.baterie !== "number") s.baterie = 100;
    s.nakupy = s.nakupy || [];
    s._hudba = null;
    s._nejlepsiSkore = s._nejlepsiSkore || 0;
    s._nejlepsiSkore2 = s._nejlepsiSkore2 || 0;
    if (s.sledujiciZobr === undefined) s.sledujiciZobr = s.sledujici;
    if (s.den1Hotovo === undefined) s.den1Hotovo = s.den !== 1;
    if (s.telefon === undefined) s.telefon = null;
    s.denniHistorie = s.denniHistorie || [];
    // chybějící pole ze starší nebo poškozené uložené hry
    const g = window.GEORGE;
    if (typeof s.jmeno !== "string" || !s.jmeno) s.jmeno = "Sparky";
    ["volby", "posty", "footprint"].forEach((k) => { if (!Array.isArray(s[k])) s[k] = []; });
    if (!Array.isArray(s.transakce)) s.transakce = g.transakce.slice();
    ["sledujici", "stopa", "stopaZacatekDne", "scenaIdx"].forEach((k) => { if (typeof s[k] !== "number") s[k] = 0; });
    if (typeof s.georgeZustatek !== "number") s.georgeZustatek = g.pocatecniZustatek;
    if (s.sledujiciZobr === undefined || typeof s.sledujiciZobr !== "number") s.sledujiciZobr = s.sledujici;
    return s;
  }

  function pokracovat() {
    const ulozena = nactiUlozenouHru();
    if (!ulozena) return;
    stav = opravStav(ulozena);
    const ulozenyMod = stav.mode;
    stav.mode = "scena";
    zobrazHerniUI();
    // uložený konec dne ani už zvolené rozhodnutí se nepřehrávají znovu
    if (ulozenyMod === "zaver") zaverDne(true);
    else if (ulozenyMod === "reakce") dalsi();
    else if (!dataDne().sceny[stav.scenaIdx]) zaverDne(true);   // poškozený index scény
    else zobrazScenu(stav.scenaIdx);
    zkontrolujNotifikace();
    toast("📂", "Načtena uložená hra.");
  }

  function restart() {
    smazUlozenouHru();
    location.reload();
  }

  // ---------- napojení UI ----------
  // tlačítko, které k nevratné akci potřebuje druhé klepnutí (pojistka proti omylu)
  function potvrzene(btn, textPotvrdit, akce) {
    const puvodni = btn.textContent;
    let t = null;
    btn.addEventListener("click", () => {
      if (btn.dataset.ceka === "1") {
        clearTimeout(t);
        btn.dataset.ceka = "0";
        btn.textContent = puvodni;
        akce();
        return;
      }
      btn.dataset.ceka = "1";
      btn.textContent = textPotvrdit;
      t = setTimeout(() => { btn.dataset.ceka = "0"; btn.textContent = puvodni; }, 4000);
    });
  }

  function uvodKrok(krok) {
    $("uvod-menu").classList.toggle("skryto", krok !== "menu");
    $("uvod-jmeno").classList.toggle("skryto", krok !== "jmeno");
    $("uvod-potvrzeni").classList.toggle("skryto", krok !== "potvrzeni");
    if (krok === "jmeno") setTimeout(() => $("input-jmeno").focus(), 50);
  }
  // report digitální stopy: co je stopa, co po sobě hráč zanechal a proč na tom záleží
  function otevriReport() {
    if (!stav || !window.REPORT) return;
    if (window.FINALE) { window.FINALE.otevri(stav); return; }   // finále nahrazuje samostatný report
    const r = window.REPORT.sestav(stav);
    const box = $("report-obsah");
    box.innerHTML = "";
    const el = (tag, cls, text) => {
      const e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text !== undefined) e.textContent = text;
      return e;
    };
    box.appendChild(el("h2", "", "Report digitální stopy"));
    box.appendChild(el("p", "report-jmeno", stav.jmeno));

    box.appendChild(el("h3", "", "Co je digitální stopa"));
    r.uvod.forEach((t) => box.appendChild(el("p", "", t)));

    box.appendChild(el("h3", "", "Tvoje stopa po sedmi dnech"));
    const hod = el("div", "report-hod");
    hod.appendChild(el("span", "report-uroven", r.hodnoceni.uroven));
    hod.appendChild(el("span", "report-pocet", `${r.hodnoceni.pocet} ${r.hodnoceni.pocet === 1 ? "prozrazená věc" : r.hodnoceni.pocet >= 2 && r.hodnoceni.pocet <= 4 ? "prozrazené věci" : "prozrazených věcí"}`));
    box.appendChild(hod);
    box.appendChild(el("p", "", r.hodnoceni.text));
    if (r.kategorie.length) {
      const chips = el("div", "report-chips");
      r.kategorie.forEach((k) => chips.appendChild(el("span", "report-chip", `${k.nazev} ×${k.pocet}`)));
      box.appendChild(chips);
    }

    if (r.polozky.length) {
      box.appendChild(el("h3", "", "Co po tobě zůstalo a proč na tom záleží"));
      r.polozky.forEach((p) => {
        const c = el("div", "report-polozka");
        c.appendChild(el("div", "report-den", `Den ${p.den} · ${p.kategorie}`));
        const a = el("p", "");
        a.appendChild(el("b", "", "Tvoje volba: "));
        a.appendChild(document.createTextNode(p.volba ? `„${p.volba}“` : "Příspěvek"));
        c.appendChild(a);
        const b = el("p", "");
        b.appendChild(el("b", "", "Co z toho zbylo: "));
        b.appendChild(document.createTextNode(p.popis));
        c.appendChild(b);
        const d2 = el("p", "");
        d2.appendChild(el("b", "", "Proč na tom záleží: "));
        d2.appendChild(document.createTextNode(p.proc));
        c.appendChild(d2);
        const e2 = el("p", "report-tip");
        e2.appendChild(el("b", "", "Příště: "));
        e2.appendChild(document.createTextNode(p.tip));
        c.appendChild(e2);
        box.appendChild(c);
      });
    } else {
      box.appendChild(el("p", "", "Žádná zveřejněná věc neprozradila nic osobního. Takhle to vypadá, když si před každým příspěvkem položíš otázku, co z něj zbude."));
    }

    if (r.dobre.length || r.dnyBezStopy.length) {
      box.appendChild(el("h3", "", "Co se ti povedlo"));
      if (r.dobre.length) {
        const ul = el("ul", "");
        r.dobre.forEach((t) => ul.appendChild(el("li", "", t)));
        box.appendChild(ul);
      }
      if (r.dnyBezStopy.length) {
        box.appendChild(el("p", "", `Dny bez prozrazení osobních údajů: ${r.dnyBezStopy.join(", ")}.`));
      }
    }

    box.appendChild(el("h3", "", "Pět pravidel na příště"));
    const ol = el("ol", "");
    r.pravidla.forEach((t) => ol.appendChild(el("li", "", t)));
    box.appendChild(ol);

    $("report").classList.remove("skryto");
    $("report").scrollTop = 0;
    $("report-karta").scrollTop = 0;
  }

  function otevriJak() { $("jak-hrat").classList.remove("skryto"); }

  // zařízení: „telefon“ = úzké svislé pódium, „pc“ = širší rozložení (pokoj + telefon vedle sebe)
  function aplikujZarizeni() {
    document.body.classList.toggle("zar-pc", prefs.zarizeni === "pc");
    document.body.classList.toggle("zar-telefon", prefs.zarizeni === "telefon");
  }
  function nastavZarizeni(z) {
    prefs.zarizeni = z;
    ulozPrefs();
    aplikujZarizeni();
    $("volba-zarizeni").classList.add("skryto");
  }

  function init() {
    aplikujZarizeni();
    if (!prefs.zarizeni) {
      $("volba-zarizeni").classList.remove("skryto");
      // nápověda: dotykové zařízení = telefon
      const dotyk = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
      $(dotyk ? "zar-telefon" : "zar-pc").classList.add("doporuceno");
    }
    $("zar-telefon").addEventListener("click", () => nastavZarizeni("telefon"));
    $("zar-pc").addEventListener("click", () => nastavZarizeni("pc"));
    document.querySelectorAll("#vzhled-volba .vzhled-tl").forEach((b) => b.addEventListener("click", () => {
      vybranyVzhled = b.dataset.vzhled === "holka" ? "holka" : "kluk";
      document.body.dataset.vzhled = vybranyVzhled;
      document.querySelectorAll("#vzhled-volba .vzhled-tl").forEach((x) => {
        const on = x === b; x.classList.toggle("vybrano", on); x.setAttribute("aria-pressed", on);
      });
    }));
    document.body.dataset.vzhled = "kluk";
    $("btn-start").addEventListener("click", zacniHruSUvodem);
    $("input-jmeno").addEventListener("keydown", (e) => {
      if (e.key === "Enter") zacniHruSUvodem();
    });
    // dvojklik na Pokračovat nesmí přeskočit scénu (tlačítko je ještě 180 ms vidět)
    $("btn-dalsi").addEventListener("click", () => { if (stav && stav.mode === "reakce") dalsi(); });
    potvrzene($("btn-restart"), "Opravdu chceš smazat dosavadní postup?", restart);
    $("btn-app-zpet").addEventListener("click", zavriApp);

    // hlavní menu: pokračovat · nová hra · nastavení · jak hrát
    const ulozena = nactiUlozenouHru();
    if (ulozena) {
      const b = $("btn-pokracovat");
      b.classList.remove("skryto");
      b.textContent = `Pokračovat · ${ulozena.jmeno}, ${stitekDne(window.DNY[ulozena.den])}`;
      b.addEventListener("click", () => { if (!stav) pokracovat(); });
      $("uvod-potvrzeni-text").textContent =
        `Máš uloženou hru (${ulozena.jmeno}, ${stitekDne(window.DNY[ulozena.den])}). Nová hra ji přepíše.`;
    }
    $("btn-nova").addEventListener("click", () => uvodKrok(nactiUlozenouHru() ? "potvrzeni" : "jmeno"));
    $("btn-prepsat").addEventListener("click", () => uvodKrok("jmeno"));
    $("btn-zrusit-prepis").addEventListener("click", () => uvodKrok("menu"));
    $("btn-jmeno-zpet").addEventListener("click", () => uvodKrok("menu"));
    $("btn-uvod-nastaveni").addEventListener("click", () => otevriApp("nastaveni"));
    $("btn-uvod-jak").addEventListener("click", otevriJak);
    $("btn-report").addEventListener("click", otevriReport);
    $("btn-report-zavrit").addEventListener("click", () => $("report").classList.add("skryto"));
    $("btn-report-tisk").addEventListener("click", () => window.print());
    $("btn-uvod-lektori").addEventListener("click", () => $("lektori").classList.remove("skryto"));
    $("btn-lektori-zavrit").addEventListener("click", () => $("lektori").classList.add("skryto"));
    $("btn-jak-zavrit").addEventListener("click", () => $("jak-hrat").classList.add("skryto"));

    // ikona telefonu v pokoji
    $("telefon-fab").addEventListener("click", otevriTelefon);

    // baterie: krok každých pár sekund
    setInterval(() => { if (stav) { bateriePosun(BAT_TIK); ulozHru(); } }, BAT_TIK * 1000);

    // dok: 3 kulatá tlačítka (telefon · úkol · menu)
    document.querySelectorAll(".ikona[data-dok]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dok = btn.dataset.dok;
        if (dok === "telefon") otevriTelefon();
        else if (dok === "ukol") prepinUkol();
        else otevriMenu();
      });
    });


    // menu
    $("btn-menu-pokracovat").addEventListener("click", zavriMenu);
    $("btn-menu-zavrit").addEventListener("click", zavriMenu);
    $("prolog-dal").addEventListener("click", () => { if (prologIdx < PROLOG.length - 1) { prologIdx++; vykresliProlog(); } else konecProlog(); });
    $("prolog-preskocit").addEventListener("click", () => { prefs.uvodHotovy = true; ulozPrefs(); konecProlog(); });
    $("navod-dal").addEventListener("click", dalNavod);
    $("navod-preskocit").addEventListener("click", konecNavod);
    window.addEventListener("resize", () => { if (!$("navod").classList.contains("skryto")) vykresliNavod(); });
    $("btn-menu-navod").addEventListener("click", () => { zavriMenu(); ukazNavod(); });
    // prohlížeč pustí zvuk až po klepnutí: první klepnutí nebo klávesa spustí automatickou hudbu
    const prvniGesto = () => { autoHudbaStart(); if (autoHudbaBezi()) { document.removeEventListener("pointerdown", prvniGesto, true); document.removeEventListener("keydown", prvniGesto, true); } };
    document.addEventListener("pointerdown", prvniGesto, true);
    document.addEventListener("keydown", prvniGesto, true);
    potvrzene($("btn-menu-restart"), "Opravdu chceš smazat dosavadní postup?", restart);
    $("btn-menu-hlavni").addEventListener("click", () => { ulozHru(); location.reload(); });

    // debug/kontrakt pro tým: window.HRA.stav atd.
    window.HRA = {
      get stav() { return stav; },
      startHry, pokracovat, zvol, dalsi, zacitDen, restart,
      otevriApp, zavriApp, bateriePosun, ukolebavka,
      get prefs() { return prefs; },
      otevriTelefon, zavriTelefon, otevriMenu, zavriMenu, prepinUkol, ukazNavod, otevriReport
    };

    // !!!!!!!! DEV CHEAT — ODSTRANIT PŘED FINÁLNÍ VERZÍ (viz DEV-CHEATS-ODSTRANIT.md) !!!!!!!!
    // vývojářský cheat: napiš na klávesnici „devskip" (mimo textová pole) → panel pro přeskakování dnů
    (function () {
      let psano = "";
      const KOD = "devskip";
      const DNY_ID = { 2: [2, 3, 4, 5], 3: [6, 7, 8, 9], 4: [11, 12, 13, 14], 5: [15, 16, 17, 18], 6: [19, 20, 21, 22], 7: [23, 24, 25, 26] };
      function zajistiHru() {
        if (!stav) {
          stav = novyStav("Sparky");
          zobrazHerniUI();
        }
        stav.den1Hotovo = true;
        try { zavriTelefon(); } catch (e) { /* telefon ještě není otevřený */ }
        ["overlay-zaver", "report", "menu"].forEach((id) => { const e = $(id); if (e) e.classList.add("skryto"); });
      }
      function skokNaDen(den, varianta) {
        zajistiHru();
        zacitDen(DNY_ID[den][varianta]);
        ulozHru();
      }
      function dalsiScena() {
        zajistiHru();
        if (stav.mode === "reakce" || stav.mode === "scena") {
          const idx = stav.scenaIdx + 1;
          if (idx >= dataDne().sceny.length) zaverDne(true);
          else { zobrazScenu(idx); ulozHru(); }
        }
      }
      function otevriDev() {
        if ($("dev-panel")) { $("dev-panel").remove(); return; }
        const p = document.createElement("div");
        p.id = "dev-panel";
        p.style.cssText = "position:fixed;top:10px;right:10px;z-index:9999;background:#111;color:#0f0;font:12px monospace;padding:10px;border:1px solid #0f0;border-radius:8px;display:flex;flex-direction:column;gap:6px;max-width:220px";
        const nadpis = document.createElement("div");
        nadpis.textContent = "DEV · přeskakování";
        p.appendChild(nadpis);
        const sel = document.createElement("select");
        sel.style.cssText = "background:#000;color:#0f0;border:1px solid #0f0";
        [1, 2, 3, 4].forEach((n) => { const o = document.createElement("option"); o.value = n - 1; o.textContent = "varianta dne " + n; sel.appendChild(o); });
        p.appendChild(sel);
        const radek = document.createElement("div");
        radek.style.cssText = "display:flex;flex-wrap:wrap;gap:4px";
        [2, 3, 4, 5, 6, 7].forEach((d) => {
          const b = document.createElement("button");
          b.textContent = "Den " + d;
          b.style.cssText = "background:#000;color:#0f0;border:1px solid #0f0;cursor:pointer";
          b.addEventListener("click", () => { skokNaDen(d, parseInt(sel.value, 10)); p.remove(); });
          radek.appendChild(b);
        });
        p.appendChild(radek);
        const akce = [
          ["Další scéna", dalsiScena],
          ["Závěr (den 10)", () => { zajistiHru(); zacitDen(10); ulozHru(); p.remove(); }],
          ["Zavřít panel", () => p.remove()]
        ];
        akce.forEach(([txt, fn]) => {
          const b = document.createElement("button");
          b.textContent = txt;
          b.style.cssText = "background:#000;color:#0f0;border:1px solid #0f0;cursor:pointer";
          b.addEventListener("click", fn);
          p.appendChild(b);
        });
        document.body.appendChild(p);
      }
      document.addEventListener("keydown", (e) => {
        const c = e.target;
        if (c && (c.tagName === "INPUT" || c.tagName === "TEXTAREA" || c.isContentEditable)) { psano = ""; return; }
        if (e.key.length !== 1) return;
        psano = (psano + e.key.toLowerCase()).slice(-KOD.length);
        if (psano === KOD) { psano = ""; otevriDev(); }
      });
      window.HRA.dev = { skokNaDen, dalsiScena, otevriDev };
    })();

    // !!!!!!!! DEV CHEAT — ODSTRANIT PŘED FINÁLNÍ VERZÍ (viz DEV-CHEATS-ODSTRANIT.md) !!!!!!!!
    // zkratka pro testování: spark.html?den=2 … ?den=7 začne novou hru rovnou ve zvoleném dni
    const skok = parseInt((location.search.match(/[?&]den=(\d)/) || [])[1], 10);
    const prvniIdDne = { 2: 2, 3: 6, 4: 11, 5: 15, 6: 19, 7: 23 };
    // !!!!!!!! DEV CHEAT — ODSTRANIT PŘED FINÁLNÍ VERZÍ (viz DEV-CHEATS-ODSTRANIT.md) !!!!!!!!
    // spark.html?konec: ukázka konce hry s ukázkovou stopou (pro testování reportu)
    if (/[?&]konec\b/.test(location.search)) {
      stav = novyStav("Sparky");
      stav.den1Hotovo = true;
      stav.sledujici = stav.sledujiciZobr = 120;
      stav.footprint.push(
        { typ: "pokoj", popis: "Na profilovce byla vidět tvoje ložnice.", den: 1, volba: "🪞 Zrcadlové selfie z ložnice", volbaId: "d1-zrcadlo" },
        { typ: "poloha", popis: "U příspěvku byla označená kavárna, ve které sedíš.", den: 1, volba: "📍 Označit místo? Ať všichni vědí, kde jsem.", volbaId: "d1-tag" },
        { typ: "kamarád", popis: "Ben byl na fotce označen bez ptaní.", den: 1, volba: "🏷️ Tagnu ho rovnou", volbaId: "d1-tagrovnou" },
        { typ: "domov", popis: "Dveře do domu prozrazeny — číslo schované, ale přece jen.", den: 3, volba: "Dveře bez čísla" }
      );
      stav.volby.push("d1-blok", "d1-varovat");
      stav.denniHistorie = [];
      stav.den = 10;
      stav.scenaIdx = 4;
      zobrazHerniUI();
      zaverDne(true);
    }
    if (prvniIdDne[skok]) {
      stav = novyStav("Sparky");
      stav.den1Hotovo = true;
      zobrazHerniUI();
      zacitDen(prvniIdDne[skok]);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();