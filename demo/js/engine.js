/* ============================================================
   Vlogger Go Life — demo
   Engine: stavový automat, rendering UI, aplikace, animace,
   multi-day routing a ukládání do localStorage.
   Vlastní člen 1 (viz UKOLY-TYM.md).

   Datový kontrakt: window.DNY / window.ROUTING / window.GEORGE /
   window.ZAVER z js/data.js.
   Vizuální kontrakt: ID/třídy z index.html + css/style.css (tým 2).
   ============================================================ */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);

  // ---------- stav ----------
  let stav = null;

  function novyStav(jmeno) {
    const g = window.GEORGE;
    return {
      jmeno,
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
  function toast(ikona, text) {
    const box = $("toasty");
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<span class="toast-ikona">${ikona}</span><span></span>`;
    el.lastChild.textContent = text;
    box.appendChild(el);
    toastFronta.push(el);
    while (toastFronta.length > 2) {
      const starsi = toastFronta.shift();
      if (starsi && starsi.parentNode) starsi.parentNode.removeChild(starsi);
    }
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
  }

  // Sledující se ve hře ukazují jen jako celkový počet ve Sparkgramu a jen
  // „zpožděně": snímek se obnoví až na začátku dne, ne hned po volbě.
  function obnovZobrazeneSledujici() {
    stav.sledujiciZobr = stav.sledujici;
  }

  function aktualizujListu() { /* HUD žádný počet neukazuje */ }

  // ---------- nastavení mimo uloženou hru (zvuk, tutorial) ----------
  // Přežije restart i novou hru; zvukové efekty jsou výchozně zapnuté.
  const PREFS_KEY = "spark-prefs";
  const prefs = { zvuk: true, tutorialHotovy: false };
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
    if (audioCtx.state === "suspended") audioCtx.resume();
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
      toast("🪫", "Baterie je vybitá. Zvuky a hudba jsou vypnuté. Zavři telefon, v pokoji se nabije.");
    } else if (stav.baterie <= 20 && pred > 20 && !stav._bat20) {
      stav._bat20 = true;
      toast("🔋", "Baterie pod 20 %. Nabije se v pokoji, nebo kup powerbanku v aplikaci George.");
    }
    if (stav.baterie > 30) stav._bat20 = false;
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
    if (hudbaTimer) { clearInterval(hudbaTimer); hudbaTimer = null; }
  }
  function hrajNaladu(n) {
    stopHudba();
    hudbaIdx = 0;
    const krok = () => {
      try {
        const x = n.noty[hudbaIdx % n.noty.length];
        const dur = (n.interval / 1000) * 1.8;
        (Array.isArray(x) ? x : [x]).forEach((f) => ton(f, dur, n.vlna, n.vol));
        if (n.bas && hudbaIdx % 4 === 0) ton(n.noty[0] / 2, dur * 1.5, "sine", n.vol * 1.4);
      } catch (e) { /* hudba je nepovinná */ }
      hudbaIdx++;
    };
    krok();
    hudbaTimer = setInterval(krok, n.interval);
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
      popis: "Provize z příspěvku",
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
      toast("💬", "Nová zpráva v Zprávách.");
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
        setTimeout(() => toast("🔔", scena.nazev), 500);
      }
      $("lihta-ukol").textContent = `${stitekDne(dataDne())} · ${scena.ukol}`;
      $("panel-text").textContent =
        typeof scena.text === "function" ? scena.text(stav) : scena.text;

      const volbyBox = $("panel-volby");
      volbyBox.innerHTML = "";
      for (const v of scena.volby) {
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
        volba: v.text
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
    btn.classList.add("vybrana");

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
  function zaverDne() {
    stav.mode = "zaver";
    const d = dataDne();
    ukolebavka();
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
    const pre = $("overlay-zaver");
    pre.classList.remove("skryto");
    zkontrolujNotifikace();
    ulozHru();
  }

  // start nového dne (volá routing přes tlačítko v závěru)
  function zacitDen(denId) {
    stav.den = denId;
    stav.scenaIdx = 0;
    stav.stopaZacatekDne = stav.stopa;
    stav.baterie = Math.max(stav.baterie, 80); // přes noc se telefon nabil
    ukazBaterii();
    obnovZobrazeneSledujici();
    $("overlay-zaver").classList.add("skryto");
    $("panel").classList.remove("skryto");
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
    { id: "rostlina", ikona: "🪴", nazev: "Rostlina do pokoje", popis: "Ozdobí pokoj. Jen pro radost.", cena: 30 },
    { id: "powerbanka", ikona: "🔋", nazev: "Powerbanka", popis: "Hned dobije 50 % baterie. Jde koupit i víckrát.", cena: 40, opakovane: true },
    { id: "motiv", ikona: "🎨", nazev: "Neonový motiv telefonu", popis: "Barevnější vzhled telefonu.", cena: 60 },
    { id: "hudbaplus", ikona: "🎹", nazev: "Hudba+", popis: "Odemkne v Hudbě náladu Neon.", cena: 80 }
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
    if (p.id === "rostlina") ukazKulisu();
    if (p.id === "motiv") telefonPosli({ type: "motiv", zap: true });
    nakupCeka = null;
    nakupZprava = `Koupeno: ${p.nazev}. Nový zůstatek: ${stav.georgeZustatek} Kč.`;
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
    for (const p of OBCHOD) {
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
      hudba:     { ikona: "🎵", nazev: "Hudba", text: "Tvůj playlister s feedem beatů. Připravujeme." },
      zpravy:    { ikona: "💬", nazev: "Zprávy", text: "Schránka zpráv od sledujících. Připravujeme." },
      hry:       { ikona: "🎮", nazev: "Hry", text: "Chytlavé hry na přestávky. Připravujeme." },
      nastaveni: { ikona: "⚙️", nazev: "Nastavení", text: "Privace, theme a notifikace. Připravujeme." }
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
    paticka.textContent = nal ? "Hraje: " + nal.title : "Klepni na náladu. Dalším klepnutím ji zastavíš.";
    o.appendChild(paticka);
    if (nal) {
      const stop = document.createElement("button");
      stop.className = "tlacitko-seda hud-stop";
      stop.textContent = "■ Zastavit hudbu";
      stop.addEventListener("click", () => {
        stopHudba();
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
      `Nejlepší skóre: ${stav[key]} · Odměna od ${m2.odmenaNaBod} bodů (+1 ♥)`;
    const odmenaEl = konec.querySelector(".hry-odmena");
    if (odmena > 0) {
      odmenaEl.textContent = `+${odmena} ♥ sledujících přímo do profilu!`;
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
      `Nejlepší skóre: ${stav._nejlepsiSkore} · Odměna od ${mg.odmenaNaBod} bodů (+1 ♥)`;
    const odmenaEl = konec.querySelector(".hry-odmena");
    if (odmena > 0) {
      odmenaEl.textContent = `+${odmena} ♥ sledujících přímo do profilu!`;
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
      "Pípnutí tlačítek, fotoaparátu a notifikací. Hudba se pouští zvlášť.",
      prefs.zvuk,
      () => {
        prefs.zvuk = !prefs.zvuk;
        ulozPrefs();
        telefonPosli({ type: "zvuk", zap: prefs.zvuk });
        if (prefs.zvuk) pip(660, 0.1);
      }
    ));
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
    $("app-prekryti").classList.remove("skryto");
  }

  function zavriApp() {
    stopHry(); // ukonči případnou rozjetou hru
    $("app-prekryti").classList.add("skryto");
  }

  // ---------- telefon (kolegova aplikace v iframe), menu, úkol ----------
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
      sledujici: stav.sledujiciZobr,
      cas: scena.cas,
      posty: stav.posty.filter((p) => !p._den1).map((p) => ({
        emoji: p.emoji, caption: p.caption, komentare: komentareKPostu(p), den: p._denZobr
      })),
      zpravy: zpravyViditelne().map((z) => ({ od: z.od, text: z.text })),
      snapshot: stav.telefon || null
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
    $("menu").classList.remove("skryto");
  }

  function zavriMenu() {
    $("menu").classList.add("skryto");
  }

  // Přepne viditelnost panelu úkolu; badge připomíná, že panel je schovaný.
  function prepinUkol() {
    if (!stav || stav.mode === "zaver") return;
    const panel = $("panel");
    const bylSkryty = panel.classList.contains("skryto");
    panel.classList.toggle("skryto");
    $("ukol-badge").classList.toggle("skryto", bylSkryty);
  }

  // ---------- start / pokračování / restart ----------
  function zobrazHerniUI() {
    $("uvod").classList.add("skryto");
    $("lihta").classList.remove("skryto");
    $("panel").classList.remove("skryto");
    $("dock").classList.remove("skryto");
    $("telefon-fab").classList.remove("skryto");
    $("lihta-jmeno").textContent = stav.jmeno;
    ukazKulisu();
    ukazBaterii();
    aktualizujListu();
  }

  function startHry() {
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
    return s;
  }

  function pokracovat() {
    const ulozena = nactiUlozenouHru();
    if (!ulozena) return;
    stav = opravStav(ulozena);
    stav.mode = "scena";
    zobrazHerniUI();
    zobrazScenu(stav.scenaIdx);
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
  function otevriJak() { $("jak-hrat").classList.remove("skryto"); }

  function init() {
    $("btn-start").addEventListener("click", startHry);
    $("input-jmeno").addEventListener("keydown", (e) => {
      if (e.key === "Enter") startHry();
    });
    $("btn-dalsi").addEventListener("click", dalsi);
    potvrzene($("btn-restart"), "Opravdu? Smaže postup", restart);
    $("btn-app-zpet").addEventListener("click", zavriApp);

    // hlavní menu: pokračovat · nová hra · nastavení · jak hrát
    const ulozena = nactiUlozenouHru();
    if (ulozena) {
      const b = $("btn-pokracovat");
      b.classList.remove("skryto");
      b.textContent = `Pokračovat · ${ulozena.jmeno}, ${stitekDne(window.DNY[ulozena.den])}`;
      b.addEventListener("click", pokracovat);
      $("uvod-potvrzeni-text").textContent =
        `Máš uloženou hru (${ulozena.jmeno}, ${stitekDne(window.DNY[ulozena.den])}). Nová hra ji přepíše.`;
    }
    $("btn-nova").addEventListener("click", () => uvodKrok(nactiUlozenouHru() ? "potvrzeni" : "jmeno"));
    $("btn-prepsat").addEventListener("click", () => uvodKrok("jmeno"));
    $("btn-zrusit-prepis").addEventListener("click", () => uvodKrok("menu"));
    $("btn-jmeno-zpet").addEventListener("click", () => uvodKrok("menu"));
    $("btn-uvod-nastaveni").addEventListener("click", () => otevriApp("nastaveni"));
    $("btn-uvod-jak").addEventListener("click", otevriJak);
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
    potvrzene($("btn-menu-restart"), "Opravdu? Smaže postup", restart);
    $("btn-menu-hlavni").addEventListener("click", () => { ulozHru(); location.reload(); });

    // debug/kontrakt pro tým: window.HRA.stav atd.
    window.HRA = {
      get stav() { return stav; },
      startHry, pokracovat, zvol, dalsi, zacitDen, restart,
      otevriApp, zavriApp, bateriePosun, ukolebavka,
      get prefs() { return prefs; },
      otevriTelefon, zavriTelefon, otevriMenu, zavriMenu, prepinUkol
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();