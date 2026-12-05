/* ============================================================
   Vlogger Go Life — demo
   Druhá mini-hra „Troll lovec" (aplikace Hry).
   Vlastní člen 4 (viz ukoly-4-agentu.md → Osoba 4).

   Kontrakt pro enginu (osoba 2, demo/js/engine.js):
     window.MINIHRA2 = {
       nazev, popis,
       trvaSekund, odmenaNaBod, maxOdmena, stavKlic,
       spust(platno, stav, onKonec),
       ukonci()
     }

   renderHry: `if (window.MINIHRA2)` → druhé tlačítko vedle „Lajky
   déšť"; při HRÁT: vytvořit prázdné <div class="hry-platno"> a
   zavolat MINIHRA2.spust(platno, stav, (skore) => { … }).
   Odměnu počítá ENGIN stejně jako u MINIGRA:
     odmena = Math.min(MAXODMENA, Math.floor(skore / odmenaNaBod))
     → +1 sledující na bod, max maxOdmena (cap kvůli routingu).
   Nejlepší skóre: stav[_nejlepsiSkore2] (stavKlic).

   stopHry()/otevriApp()/zavriApp(): volat MINIHRA2.ukonci()
   (guardovaně) — hra se uklidí sama i bez toho, když platno
   zmizí z DOM (přepnutí aplikace), ale odměna se pak nedopíše.

   Implementace: čistý DOM + Web Animations API (element.animate),
   žádné CSS soubory ani obrázky; vlastní timery, úklid při konci,
   ukončení i při znovu zavolání spust(). Zvuk přes
   `if (window.ZVUK) ZVUK.play("klik")` — volitelný.
   Žádný side-effect při načtení kromě window.MINIHRA2.
   ============================================================ */
(function () {
  "use strict";

  if (!window || typeof window !== "object") return;

  const TROLLI = ["👺", "👹", "💀"];
  const TRVA_SEKUND = 20;
  const SPAWN_MS = 520;
  const ODMENA_NA_BOD = 50;
  const MAX_ODMENA = 3;

  let aktivni = null; // { platno, stav, onKonec, skore, zbyva, hotova, timery }

  // Pípnutí při chycení trolla. js/zvuk.js se v index.html nenačítá, takže
  // vlastní krátký pípák (stejně jako engine.pip): respektuje Nastavení →
  // Zvukové efekty (HRA.prefs.zvuk) a vybitou baterii; vše v try/catch.
  let pipCtx = null;
  function pipChyceni() {
    try {
      if (window.ZVUK && typeof window.ZVUK.play === "function" && window.ZVUK.jeZaply && window.ZVUK.jeZaply()) {
        window.ZVUK.play("klik");
        return;
      }
      const hra = window.HRA;
      if (!hra || !hra.prefs || !hra.prefs.zvuk) return;
      if (hra.stav && hra.stav.baterie <= 0) return;
      const Ac = window.AudioContext || window.webkitAudioContext;
      if (!Ac) return;
      pipCtx = pipCtx || new Ac();
      if (pipCtx.state === "suspended") { const p = pipCtx.resume(); if (p && p.catch) p.catch(function () {}); }
      const t = pipCtx.currentTime;
      const osc = pipCtx.createOscillator();
      const g = pipCtx.createGain();
      osc.type = "triangle";
      osc.frequency.value = 600 + Math.random() * 400;
      g.gain.setValueAtTime(0.09, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
      osc.connect(g);
      g.connect(pipCtx.destination);
      osc.start(t);
      osc.stop(t + 0.07);
    } catch (e) { /* zvuk je nepovinný */ }
  }

  function cistTimery(h) {
    for (const t of h.timery) { try { clearInterval(t); } catch (e) {} }
    h.timery = [];
  }

  function vypratPlatno(h) {
    // platno je vlastní — odstraním jen prvky, které hra vytvořila
    // (atributový selektor: ".troll-lovec-*" by nebyl wildcard, ale
    //  doslovná třída, takže by se nic nenašlo a HUD by se duplikoval)
    const sve = h.platno.querySelectorAll('[class*="troll-lovec-"]');
    for (const el of sve) el.remove();
  }

  // TICHÝ úklid (přepnutí/zavření aplikace, restart): onKonec NEVOLÁ —
  // engín by jinak výslednou obrazovkou přepsal obsah jiné aplikace.
  // Odměna za přerušený běh se nedopisuje (konzistentní i s odpojením).
  function ukonci() {
    if (!aktivni) return;
    const h = aktivni;
    aktivni = null;
    cistTimery(h);
    vypratPlatno(h);
  }

  function konecHry() {
    if (!aktivni || aktivni.hotova) return;
    aktivni.hotova = true;
    const h = aktivni;
    cistTimery(h);
    vypratPlatno(h);
    aktivni = null;
    if (h.onKonec) {
      try { h.onKonec(h.skore); } catch (e) { /* engine se stará o UI */ }
    }
  }

  function spust(platno, stav, onKonec) {
    if (!platno || typeof platno.appendChild !== "function") return;
    if (!stav || typeof onKonec !== "function") {
      // bez enginu (testovací spustení) — hratelné i tak
      stav = stav || {};
      onKonec = onKonec || function () {};
    }
    // restart — předchozí běh ticho ukliď
    if (aktivni) ukonci();

    const h = {
      platno: platno,
      stav: stav,
      onKonec: onKonec,
      skore: 0,
      zbyva: TRVA_SEKUND,
      hotova: false,
      timery: []
    };
    aktivni = h;

    // HUD ve stylu Lajky déšť (třídy .hry-hud jsou v style.css)
    const hud = document.createElement("div");
    hud.className = "hry-hud troll-lovec-hud";
    hud.innerHTML =
      `<span class="hry-skore-radek">👺 <b class="troll-lovec-skore">0</b></span>` +
      `<span class="troll-lovec-cas">${TRVA_SEKUND}s</span>`;
    platno.appendChild(hud);
    const skoreEl = hud.querySelector(".troll-lovec-skore");
    const casEl = hud.querySelector(".troll-lovec-cas");

    function spawn() {
      if (h.hotova) return;
      const troll = document.createElement("span");
      troll.className = "troll-lovec-troll";
      troll.textContent = TROLLI[Math.floor(Math.random() * TROLLI.length)];
      troll.style.position = "absolute";
      troll.style.bottom = "-48px";
      // vodorovně v px podle skutečné šířky plátna, ať troll (~60 px) nevyčnívá
      const sirka = h.platno.clientWidth || 300;
      const vyska = h.platno.clientHeight || 420;
      troll.style.left = Math.round(6 + Math.random() * Math.max(0, sirka - 72)) + "px";
      troll.style.fontSize = "30px";
      troll.style.cursor = "pointer";
      troll.style.willChange = "transform, opacity";
      troll.style.filter = "drop-shadow(0 2px 6px rgba(167, 139, 250, .5))";

      const chyceny = { hodnota: false };
      const dur = 1500 + Math.random() * 900;

      if (typeof troll.animate === "function") {
        // stoupá ze spodní hranice přes plátno (~420 px + vzhůru)
        const lete = troll.animate([
          { transform: "translateY(0) scale(.5) rotate(-6deg)", opacity: 0 },
          { transform: "translateY(-30px) scale(1) rotate(0deg)", opacity: 1, offset: 0.12 },
          { transform: "translateY(-" + Math.round(vyska - 40) + "px) scale(1) rotate(6deg)", opacity: 1, offset: 0.82 },
          { transform: "translateY(-" + Math.round(vyska + 20) + "px) scale(.85)", opacity: 0 }
        ], { duration: dur, easing: "linear" });
        lete.onfinish = () => { if (!chyceny.hodnota) troll.remove(); };
      } else {
        // fallback bez WAAPI — rychle zmizí, aby plátno nezaseklo
        const t = setTimeout(() => { if (!chyceny.hodnota) troll.remove(); }, dur);
        h.timery.push(t);
      }

      troll.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        if (chyceny.hodnota || h.hotova) return;
        chyceny.hodnota = true;
        h.skore++;
        skoreEl.textContent = String(h.skore);
        pipChyceni();
        if (typeof troll.animate === "function") {
          const pry = troll.animate([
            { transform: "scale(1.4)", opacity: 1 },
            { transform: "scale(.2)", opacity: 0 }
          ], { duration: 180, easing: "ease-in" });
          pry.onfinish = () => troll.remove();
        } else {
          setTimeout(() => troll.remove(), 180);
        }
      });

      platno.appendChild(troll);
    }

    const tik = setInterval(() => {
      if (h.hotova) return;
      // platno už není v DOM (aplikace se zavřela)? ukliď, onKonec nevolám —
      // engine by přepsal obsah jiné aplikace
      if (!h.platno.isConnected) {
        cistTimery(h);
        vypratPlatno(h);
        aktivni = null;
        return;
      }
      h.zbyva--;
      casEl.textContent = h.zbyva + "s";
      if (h.zbyva <= 0) konecHry();
    }, 1000);

    h.timery.push(setInterval(spawn, SPAWN_MS));
    h.timery.push(tik);
    spawn(); // první troll hned
  }

  window.MINIHRA2 = {
    nazev: "Troll lovec",
    popis: "Trollové vyskakují zdola — klepni je, než zmizí! (20 s)",
    trvaSekund: TRVA_SEKUND,
    odmenaNaBod: ODMENA_NA_BOD,
    maxOdmena: MAX_ODMENA,
    stavKlic: "_nejlepsiSkore2",
    spust: spust,
    ukonci: function () { ukonci(false); }
  };
})();
