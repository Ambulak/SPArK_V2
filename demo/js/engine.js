/* ============================================================
   Vlogger Go Life — demo
   Engine: stavový automat, rendering UI, aplikace, animace.
   Vlastní člen týmu A (viz UKOLY-TYM.md).

   Datový kontrakt: window.DEN1 z js/data.js (tým B).
   Vizuální kontrakt: ID/třídy z index.html + css/style.css (tým C).
   ============================================================ */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);

  // ---------- stav ----------
  let stav = null;

  function novyStav(jmeno) {
    const g = window.DEN1.george;
    return {
      jmeno,
      den: window.DEN1.den,
      scenaIdx: 0,
      mode: "scena",            // scena |reakce| zaver
      sledujici: 0,
      stopa: 0,                 // 0 čistá · 1 osobní · 2 odhalující
      footprint: [],
      volby: [],                // id vybraných voleb
      posty: [],                // příspěvky pro Sparkgram
      georgeZustatek: g.pocatecniZustatek,
      transakce: g.transakce.slice(),
      _sponzor: false
    };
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

  // ---------- George: události ----------
  function zkontrolujGeorge() {
    for (const u of window.DEN1.george.udalosti) {
      if (u.podminka(stav)) {
        for (const t of u.transakce) {
          stav.transakce.push(Object.assign({ novy: true }, t));
          stav.georgeZustatek += t.castka;
        }
        if (u.oznac) stav[u.oznac] = true;
        $("telefon-badge").classList.remove("skryto");
        $("ap-george-badge").classList.remove("skryto");
        toast("💸", "Přišla platba do George.");
      }
    }
  }

  // ---------- scény ----------
  // podnebí místnosti podle času scény (od 18:00 = večer)
  function nastavPodne(cas) {
    const h = parseInt(String(cas || "9:00"), 10);
    $("mistnost").classList.toggle("vecer", h >= 18);
  }

  function zobrazScenu(i) {
    const scena = window.DEN1.sceny[i];
    stav.mode = "scena";
    stav.scenaIdx = i;

    const panel = $("panel");
    panel.classList.add("prechod");
    setTimeout(() => {
      $("panel-nazev").textContent = scena.nazev;
      $("panel-cas").textContent = scena.cas;
      nastavPodne(scena.cas);
      $("lihta-ukol").textContent = `Den ${stav.den} · ${scena.ukol}`;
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

    // aplikace delta
    const staryPocet = stav.sledujici;
    stav.sledujici = Math.max(0, stav.sledujici + v.sledujici);
    stav.stopa = Math.max(stopa, v.stopa);
    stav.volby.push(v.id);
    if (v.footprint) stav.footprint.push(v.footprint);
    if (v.post) {
      stav.posty.push(Object.assign(
        {
          autor: stav.jmeno,
          laiky: v.laiky || 0,
          _scenaId: window.DEN1.sceny[stav.scenaIdx].id,
          _volbaId: v.id
        },
        v.post
      ));
    }

    // vizuál voleb
    const tlacitka = $("panel-volby").querySelectorAll(".tlacitko-volba");
    tlacitka.forEach((b) => {
      if (b !== btn) b.classList.add("ztlumena");
    });
    btn.classList.add("vybrana");

    // animace postavy
    const mistnost = $("mistnost");
    mistnost.classList.remove("react", "sad");
    void mistnost.offsetWidth; // restart animace
    mistnost.classList.add(v.sledujici < 0 ? "sad" : "react");
    setTimeout(() => mistnost.classList.remove("react", "sad"), 1200);

    // čítač + lišta
    const chip = $("lihta-vpravo");
    chip.classList.remove("pop", "minus");
    void chip.offsetWidth;
    chip.classList.add(v.sledujici < 0 ? "minus" : "pop");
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

    zkontrolujGeorge();
  }

  function dalsi() {
    const dalsiIdx = stav.scenaIdx + 1;
    if (dalsiIdx >= window.DEN1.sceny.length) {
      zaverDne();
    } else {
      zobrazScenu(dalsiIdx);
    }
  }

  // ---------- závěr dne ----------
  function zaverDne() {
    stav.mode = "zaver";
    const z = window.DEN1.zaver;
    $("zaver-nadpis").textContent = z.nadpis;
    $("zaver-pocet").textContent = "0";
    $("zaver-deny").textContent = z.dalsiDen;
    $("zaver-george").textContent = z.georgeRadek(stav);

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

      // komentáře k příspěvku (z volby, která příspěvek vytvořila)
      const komenty = document.createElement("div");
      komenty.className = "sg-komentare";
      const scena = window.DEN1.sceny.find((s) => s.id === p._scenaId);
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

  const NAZWY_APP = {
    sparkgram: "Sparkgram",
    george: "George",
    hudba: "Hudba",
    zpravy: "Zprávy",
    hry: "Hry",
    nastaveni: "Nastavení"
  };

  function otevriApp(app) {
    $("app-nazev").textContent = NAZWY_APP[app] || app;
    if (app === "sparkgram") renderSparkgram();
    else if (app === "george") {
      renderGeorge();
      // po navštívení George mizí badge
      $("telefon-badge").classList.add("skryto");
      $("ap-george-badge").classList.add("skryto");
      stav.transakce.forEach((t) => delete t.novy);
    } else renderPlaceholder(app);
    $("app-prekryti").classList.remove("skryto");
  }

  function zavriApp() {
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
    $("menu-info").textContent =
      `Den ${stav.den} · ${stav.jmeno} · ♥ ${stav.sledujici} sledujících`;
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

  // ---------- start / restart ----------
  function startHry() {
    const zadane = $("input-jmeno").value.trim();
    const jmeno = zadane.length ? zadane : "Sparky";
    stav = novyStav(jmeno);

    $("uvod").classList.add("skryto");
    $("lihta").classList.remove("skryto");
    $("panel").classList.remove("skryto");
    $("dock").classList.remove("skryto");
    $("lihta-jmeno").textContent = jmeno;
    aktualizujListu();
    zobrazScenu(0);
    toast("👋", `Vítej na Sparkgramu, ${jmeno}!`);
  }

  function restart() {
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
      startHry, zvol, dalsi, restart,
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