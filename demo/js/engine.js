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
      _nastaveni: { zvuk: false, vecerForce: false },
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
    setTimeout(() => {
      el.classList.add("odchaz");
      setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
        const i = toastFronta.indexOf(el);
        if (i >= 0) toastFronta.splice(i, 1);
      }, 260);
    }, 2200);
  }

  // count-up čítače sledujících
  function animujPocet(el, od, na, trvaMs) {
    const start = performance.now();
    function krok(now) {
      const t = Math.min(1, (now - start) / trvaMs);
      el.textContent = Math.round(od + (na - od) * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(krok);
    }
    requestAnimationFrame(krok);
  }

  function aktualizujListu() {
    $("lihta-pocet").textContent = stav.sledujici;
  }

  // ---------- zvuk (WebAudio, žádné soubory; přepínač v Nastavení) ----------
  let audioCtx = null;
  function pip(frekvence, trva = 0.09, typ = "sine", hlasitost = 0.12) {
    if (!stav || !stav._nastaveni || !stav._nastaveni.zvuk) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = audioCtx || new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = typ;
      osc.frequency.value = frekvence;
      gain.gain.setValueAtTime(hlasitost, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + trva);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + trva);
    } catch (e) { /* zvuk je nepovinný — hra běží dál */ }
  }

  // animace chipu sledujících (+/−)
  function animujChip(plus) {
    const chip = $("lihta-vpravo");
    chip.classList.remove("pop", "minus");
    void chip.offsetWidth;
    chip.classList.add(plus ? "pop" : "minus");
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
        $("telefon-badge").classList.remove("skryto");
        $("ap-george-badge").classList.remove("skryto");
        toast("💸", "Přišla platba do George.");
        pip(523, 0.09);
        setTimeout(() => pip(784, 0.13), 110);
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
      popis: `Provize z příspěvku (${v.laiky} lajků)`,
      castka,
      den: `Den ${dataDne().den}`
    });
    stav.georgeZustatek += castka;
    $("telefon-badge").classList.remove("skryto");
    $("ap-george-badge").classList.remove("skryto");
    toast("💸", `Provize +${castka} Kč do George.`);
    pip(784, 0.1);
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
      $("lihta-ukol").textContent = `Den ${dataDne().den} · ${scena.ukol}`;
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
        if (v.popis) {
          const p = document.createElement("span");
          p.className = "volba-popis";
          p.textContent = v.popis;
          btn.appendChild(p);
        }
        // náhled dopadu přímo ve volbě — checklist „všechny volby zobrazují,
        // jak mění sledující a digitální stopu" (pill styluje apps.css)
        const pill = document.createElement("span");
        pill.className = "volba-delta";
        const tokenu = [];
        if (v.sledujici) tokenu.push((v.sledujici > 0 ? "+" : "") + v.sledujici + " ♥");
        if (v.stopa) tokenu.push("stopa +" + v.stopa);
        pill.textContent = tokenu.length ? tokenu.join(" · ") : "bez dopadu";
        btn.appendChild(pill);
        btn.addEventListener("click", () => zvol(v, btn));
        volbyBox.appendChild(btn);
      }

      $("panel-react").classList.add("skryto");
      volbyBox.classList.remove("skryto");
      panel.classList.remove("prechod");
    }, 180);
  }

  function zvol(v, btn) {
    if (stav.mode !== "scena") return;
    stav.mode = "reakce";
    pip(v.sledujici < 0 ? 330 : 660, 0.08, "triangle");

    // aplikace delta
    const staryPocet = stav.sledujici;
    stav.sledujici = Math.max(0, stav.sledujici + v.sledujici);
    stav.stopa = Math.max(stav.stopa, v.stopa);
    stav.volby.push(v.id);
    if (v.footprint) stav.footprint.push(v.footprint);
    if (v.post) {
      stav.posty.push(Object.assign(
        {
          autor: stav.jmeno,
          laiky: v.laiky || 0,
          _scenaId: dataDne().sceny[stav.scenaIdx].id,
          _volbaId: v.id
        },
        v.post
      ));
      // výdělek z příspěvku (George): provize z lajků
      provizeZPostu(v);
    }

    // vizuál voleb
    const tlacitka = $("panel-volby").querySelectorAll(".tlacitko-volba");
    tlacitka.forEach((b) => {
      if (b !== btn) b.classList.add("ztlumena");
    });
    btn.classList.add("vybrana");

    // animace postavy + výraz (kontrakt člena 1: .react/.sad + výraz
    // .nadsene / .decidovany / .unaveny podle typu volby a času scény)
    const mistnost = $("mistnost");
    const vyskladaneVyrazy = ["react", "sad", "nadsene", "decidovany", "unaveny"];
    mistnost.classList.remove(...vyskladaneVyrazy);
    void mistnost.offsetWidth; // restart animace
    if (v.sledujici < 0) {
      mistnost.classList.add("sad");
    } else {
      mistnost.classList.add("react");
      const hSceny = parseInt(String((dataDne().sceny[stav.scenaIdx] || {}).cas || "9:00"), 10);
      if (v.stopa > 0) {
        mistnost.classList.add("decidovany");   // odvážná volba s stopou
      } else if (hSceny >= 21) {
        mistnost.classList.add("unaveny");      // pozitivní, ale pozdní noc
      } else {
        mistnost.classList.add("nadsene");      // radost z růstu
      }
    }
    setTimeout(() => mistnost.classList.remove(...vyskladaneVyrazy), 1200);

    // čítač + lišta
    animujChip(v.sledujici >= 0);
    animujPocet($("lihta-pocet"), staryPocet, stav.sledujici, 600);

    // reakce: komentáře + delta + následek
    const komBox = $("react-komentare");
    komBox.innerHTML = "";
    (v.komentar || []).forEach((k, i) => komBox.appendChild(renderKomentar(k, i)));

    const delta = $("react-delta");
    delta.classList.remove("skryto", "plus", "minus");
    if (v.sledujici === 0) {
      delta.classList.add("skryto");
    } else {
      delta.classList.add(v.sledujici > 0 ? "plus" : "minus");
      delta.textContent = `${v.sledujici > 0 ? "+" : ""}${v.sledujici} ♥ sledujících`;
    }
    $("react-vysledek").textContent = v.vysledek;

    setTimeout(() => {
      $("panel-volby").classList.add("skryto");
      $("panel-react").classList.remove("skryto");
    }, 250);

    zkontrolujNotifikace();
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
    const z = d.zaver || window.ZAVER;
    $("zaver-nadpis").textContent = `Den ${d.den} skončil`;
    $("zaver-pocet").textContent = "0";
    $("zaver-george").textContent = z.georgeRadek(stav);

    // routing: existuje další den pro tuto variantu?
    const routing = window.ROUTING.poDni[stav.den];
    const dalsiId = routing ? routing(stav) : null;
    const btnDalsiDen = $("btn-zaver-dalsi-den");
    if (dalsiId && window.DNY[dalsiId]) {
      const nd = window.DNY[dalsiId];
      btnDalsiDen.textContent =
        `Pokračovat: Den ${nd.den}${nd.nazev ? " · " + nd.nazev : ""}`;
      btnDalsiDen.classList.remove("skryto");
      btnDalsiDen.onclick = () => zacitDen(dalsiId);
      $("zaver-deny").textContent = "";
    } else {
      btnDalsiDen.classList.add("skryto");
      btnDalsiDen.onclick = null;
      $("zaver-deny").textContent = z.dalsiDen;
    }

    const stopaBox = $("zaver-stopa");
    stopaBox.innerHTML = "";
    if (stav.footprint.length === 0) {
      stopaBox.textContent = z.stopaCista;
    } else {
      for (const f of stav.footprint) {
        const radek = document.createElement("div");
        radek.className = "stopa-polozka";
        radek.innerHTML = `<span class="stopa-ikona">👣</span><span></span>`;
        radek.lastChild.textContent = f.popis;
        stopaBox.appendChild(radek);
      }
    }

    $("panel").classList.add("skryto");
    const pre = $("overlay-zaver");
    pre.classList.remove("skryto");
    animujPocet($("zaver-pocet"), 0, stav.sledujici, 900);
    ulozHru();
  }

  // start nového dne (volá routing přes tlačítko v závěru)
  function zacitDen(denId) {
    stav.den = denId;
    stav.scenaIdx = 0;
    stav.stopaZacatekDne = stav.stopa;
    $("overlay-zaver").classList.add("skryto");
    $("panel").classList.remove("skryto");
    const d = dataDne();
    toast("🌅", `Den ${d.den}${d.nazev ? " · " + d.nazev : ""}`);
    zobrazScenu(0);
    zkontrolujNotifikace();
    ulozHru();
  }

  // ---------- aplikace ----------
  function renderSparkgram() {
    const o = $("app-obsah");
    o.innerHTML = "";

    // profil
    const profil = document.createElement("div");
    profil.className = "sg-profil";
    profil.innerHTML = `
      <div class="sg-avatar">★</div>
      <div>
        <div class="sg-jmeno"></div>
        <div class="sg-prezdivka"></div>
        <div class="sg-statistiky">
          <span><b>${stav.posty.length}</b>příspěvků</span>
          <span><b>${stav.sledujici}</b>sledujících</span>
        </div>
      </div>`;
    profil.querySelector(".sg-jmeno").textContent = stav.jmeno;
    profil.querySelector(".sg-prezdivka").textContent =
      "@" + stav.jmeno.toLowerCase().replace(/[^a-z0-9]+/g, "_");
    o.appendChild(profil);

    // příspěvky
    if (stav.posty.length === 0) {
      const prazdno = document.createElement("div");
      prazdno.className = "sg-prazdno";
      prazdno.innerHTML = `<span class="velike">📭</span>Zatím žádné příspěvky.<br>Timeline čeká.`;
      o.appendChild(prazdno);
      return;
    }
    for (const p of stav.posty) {
      const karta = document.createElement("div");
      karta.className = "sg-prispevek";
      const hlava = document.createElement("div");
      hlava.className = "sg-prispevek-hlava";
      hlava.innerHTML = `<div class="sg-mini-avatar">★</div><b></b>`;
      hlava.querySelector("b").textContent = stav.jmeno;
      const thumb = document.createElement("div");
      thumb.className = "sg-thumb";
      thumb.textContent = p.emoji;
      const text = document.createElement("div");
      text.className = "sg-prispevek-text";
      text.textContent = p.caption;
      const laiky = document.createElement("div");
      laiky.className = "sg-prispevek-laiky";
      laiky.textContent = `♥ ${p.laiky ?? 0} lajků`;
      karta.appendChild(hlava);
      karta.appendChild(thumb);
      karta.appendChild(text);
      karta.appendChild(laiky);

      // komentáře k příspěvku (z volby, která příspěvek vytvořila);
      // příspěvky přežívají mezi dny, takže hledáme ve všech dnech
      const komenty = document.createElement("div");
      komenty.className = "sg-komentare";
      let scena = null;
      for (const key of Object.keys(window.DNY)) {
        scena = window.DNY[key].sceny.find((s) => s.id === p._scenaId);
        if (scena) break;
      }
      const volba = scena && scena.volby.find((v) => v.id === p._volbaId);
      if (volba) {
        for (const k of volba.komentar || []) {
          komenty.appendChild(renderKomentar(k));
        }
      }
      if (komenty.children.length) karta.appendChild(komenty);
      o.appendChild(karta);
    }
  }

  function renderGeorge() {
    const o = $("app-obsah");
    o.innerHTML = "";
    const karta = document.createElement("div");
    karta.className = "gc-zustatek";
    karta.innerHTML = `<div class="popis">Zůstatek</div><div class="castka"></div>`;
    karta.querySelector(".castka").textContent = stav.georgeZustatek + " Kč";
    o.appendChild(karta);

    const seznam = document.createElement("div");
    seznam.className = "gc-transakce";
    for (const t of stav.transakce) {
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

  // ---------- Zprávy: chat od Bena, @mika.v, studia a sponzora ----------
  function renderZpravy() {
    const o = $("app-obsah");
    o.innerHTML = "";
    const viditelne = zpravyViditelne();
    if (viditelne.length === 0) {
      const prazdno = document.createElement("div");
      prazdno.className = "sg-prazdno";
      prazdno.innerHTML = `<span class="velike">📭</span>Schránka je prázdná.<br>Zatím tu nikdo není.`;
      o.appendChild(prazdno);
      return;
    }
    const seznam = document.createElement("div");
    seznam.className = "msg-seznam";
    for (const z of viditelne) {
      const r = document.createElement("div");
      r.className = "msg-radek";
      const av = document.createElement("div");
      av.className = "msg-avatar";
      av.style.background = barvaAvatar(z.od);
      av.textContent = z.od.replace("@", "").charAt(0).toUpperCase();
      const bublina = document.createElement("div");
      bublina.className = "msg-bubble";
      const od = document.createElement("div");
      od.className = "msg-od";
      od.textContent = z.od;
      const text = document.createElement("div");
      text.className = "msg-text";
      text.textContent = z.text;
      bublina.appendChild(od);
      bublina.appendChild(text);
      r.appendChild(av);
      r.appendChild(bublina);
      seznam.appendChild(r);
    }
    o.appendChild(seznam);
    // otevřením se zprávy označí jako přečtené → badge zmizí
    stav._zpravyPrectene = viditelne.map((z) => z.id);
    const badge = $("ap-zpravy-badge");
    if (badge) badge.classList.add("skryto");
    ulozHru();
  }

  // ---------- Hudba: playlist (přehrávání = vizuál, bez audio souborů) ----------
  function renderHudba() {
    const o = $("app-obsah");
    o.innerHTML = "";
    const playlist = window.HUDBA || [];
    const celkemMin = Math.round(playlist.length * 3.2);

    const hlava = document.createElement("div");
    hlava.className = "hud-hlava";
    hlava.innerHTML = `<span class="hud-cover-velike">🎧</span>
      <div><b>TVŮJ PLAYLIST</b><span></span></div>`;
    hlava.querySelector("div span").textContent =
      `${playlist.length} skladeb · ${celkemMin} minut klidu`;
    o.appendChild(hlava);

    const seznam = document.createElement("div");
    seznam.className = "hud-seznam";
    for (const s of playlist) {
      const hraje = stav._hudba === s.id;
      const r = document.createElement("div");
      r.className = "hud-skladba" + (hraje ? " hraje" : "");
      const cover = document.createElement("span");
      cover.className = "hud-cover";
      cover.textContent = s.emoji;
      const info = document.createElement("span");
      info.className = "hud-info";
      const tit = document.createElement("b");
      tit.textContent = s.title;
      const aut = document.createElement("span");
      aut.textContent = s.autor;
      info.appendChild(tit);
      info.appendChild(aut);
      const pravo = document.createElement("span");
      pravo.className = "hud-pravo";
      if (hraje) {
        pravo.innerHTML = `<span class="hud-ekv"><i></i><i></i><i></i></span><span class="hud-doba"></span>`;
      } else {
        pravo.innerHTML = `<span class="hud-doba"></span><span class="hud-play">▶</span>`;
      }
      pravo.querySelector(".hud-doba").textContent = s.doba;
      r.appendChild(cover);
      r.appendChild(info);
      r.appendChild(pravo);
      r.addEventListener("click", () => {
        stav._hudba = hraje ? null : s.id;
        pip(hraje ? 392 : 523, 0.07, "triangle");
        renderHudba();
        ulozHru();
      });
      seznam.appendChild(r);
    }
    o.appendChild(seznam);

    const paticka = document.createElement("div");
    paticka.className = "hud-paticka";
    paticka.textContent = stav._hudba
      ? "Hraje: " + (playlist.find((s) => s.id === stav._hudba) || {}).title
      : "Klepni na skladbu a nech ji „hrát“.";
    o.appendChild(paticka);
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
      aktualizujListu();
      animujChip(true);
      toast("👺", `+${odmena} sledujících z Troll lovce!`);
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
      aktualizujListu();
      animujChip(true);
      toast("♥", `+${odmena} sledujících z mini-hry!`);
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
    const n = stav._nastaveni;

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
      "Pípnutí tlačítek a notifikací. Čistě WebAudio — žádné soubory.",
      n.zvuk,
      () => { n.zvuk = !n.zvuk; if (n.zvuk) pip(660, 0.1); }
    ));
    karta.appendChild(radek(
      "Vždy večer",
      "Místnost zůstane ve večerním světle i dopoledne.",
      n.vecerForce,
      () => {
        n.vecerForce = !n.vecerForce;
        const scena = dataDne().sceny[stav.scenaIdx];
        if (scena) nastavPodne(scena.cas);
      }
    ));
    o.appendChild(karta);

    const sekce = document.createElement("div");
    sekce.className = "nst-sekce";
    sekce.innerHTML = `<h3>O hře</h3>
      <p>Vlogger Go Life — demo. Tvoje čísla, stopy a transakce se ukládají do prohlížeče (localStorage).</p>
      <p>Hru restartuješ v Menu → „Hrát znovu“.</p>
      <p>Verze 1.0.1 · Inspirováno hrami Vlogger Go Viral a BitLife</p>`;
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
    if (app === "sparkgram") renderSparkgram();
    else if (app === "george") {
      renderGeorge();
      // po navštívení George mizí badge
      $("telefon-badge").classList.add("skryto");
      $("ap-george-badge").classList.add("skryto");
      stav.transakce.forEach((t) => delete t.novy);
    }
    else if (app === "zpravy") renderZpravy();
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

  // ---------- telefon, menu, úkol ----------
  function otevriTelefon() {
    if (!stav) return;
    $("telefon-jmeno").textContent = stav.jmeno;
    $("telefon").classList.remove("skryto");
  }

  function zavriTelefon() {
    $("telefon").classList.add("skryto");
  }

  function otevriMenu() {
    if (!stav) return;
    const d = dataDne();
    $("menu-info").textContent =
      `Den ${d.den}${d.nazev ? " · " + d.nazev : ""} · ${stav.jmeno} · ♥ ${stav.sledujici}`;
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
    $("lihta-jmeno").textContent = stav.jmeno;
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
    s._nastaveni = Object.assign({ zvuk: false, vecerForce: false }, s._nastaveni);
    s._nejlepsiSkore = s._nejlepsiSkore || 0;
    s._nejlepsiSkore2 = s._nejlepsiSkore2 || 0;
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
  function init() {
    $("btn-start").addEventListener("click", startHry);
    $("input-jmeno").addEventListener("keydown", (e) => {
      if (e.key === "Enter") startHry();
    });
    $("btn-dalsi").addEventListener("click", dalsi);
    $("btn-restart").addEventListener("click", restart);
    $("btn-app-zpet").addEventListener("click", zavriApp);

    // pokračování z uložené hry
    if (nactiUlozenouHru()) {
      $("btn-pokracovat").classList.remove("skryto");
      $("btn-pokracovat").addEventListener("click", pokracovat);
    }

    // dok: 3 kulatá tlačítka (telefon · úkol · menu)
    document.querySelectorAll(".ikona[data-dok]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dok = btn.dataset.dok;
        if (dok === "telefon") otevriTelefon();
        else if (dok === "ukol") prepinUkol();
        else otevriMenu();
      });
    });

    // aplikace uvnitř telefonu
    document.querySelectorAll(".ap-btn[data-app]").forEach((btn) => {
      btn.addEventListener("click", () => otevriApp(btn.dataset.app));
    });
    $("btn-telefon-zpet").addEventListener("click", zavriTelefon);

    // menu
    $("btn-menu-pokracovat").addEventListener("click", zavriMenu);
    $("btn-menu-zavrit").addEventListener("click", zavriMenu);
    $("btn-menu-restart").addEventListener("click", restart);

    // debug/kontrakt pro tým: window.HRA.stav atd.
    window.HRA = {
      get stav() { return stav; },
      startHry, pokracovat, zvol, dalsi, zacitDen, restart,
      otevriApp, zavriApp,
      otevriTelefon, zavriTelefon, otevriMenu, zavriMenu, prepinUkol
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();