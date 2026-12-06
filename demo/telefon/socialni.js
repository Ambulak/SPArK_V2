/* ============================================================
   SPArK — telefon: SparkBook (rodiče) a SnapSpark (kámoši)
   Čistě dekorativní obsah po dnech 1–7. Reakce jsou jen lokální
   a nijak neovlivňují hru (žádné sledující, stopa ani dopady voleb).
   window.SOCIALNI = { renderBook(den, vzhled), renderSnap(den, vzhled) }
   ============================================================ */
(function () {
  "use strict";

  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const av = (typ, vel, vzhled) => window.avatarSvg({ typ: typ, velikost: vel, vzhled: vzhled });
  const avJ = (jmeno, vel, vzhled) => window.avatarPodleJmena(jmeno, vel, vzhled);

  /* ================= SPARKBOOK: příspěvky rodičů ================= */

  const JM = { mama: "Máma", tata: "Táta" };

  // scena: "rodina" = Máma, Táta a Sparky z avatarů; jinak emoji
  const BOOK = [
    { id: "b1a", den: 1, od: "mama", cas: "7:40", text: "Dnes má Sparky první den na síti. Držím palce a hlídám, ať se nezapomene nasnídat. 💛", scena: "☀️",
      like: 12, srdce: 9, kom: [{ od: "Teta Jana", text: "Ať se daří! 🍀" }, { od: "Táta", text: "Snídaně je na stole." }] },
    { id: "b1b", den: 1, od: "tata", cas: "19:15", text: "Telefon nabíjet. Heslo nikomu neříkat. Konec přednášky. 🔋",
      like: 8, srdce: 2, kom: [{ od: "Máma", text: "Skvělá přednáška, miláčku. 😄" }] },

    { id: "b2a", den: 2, od: "mama", cas: "8:05", text: "Dnes ráno jsme se zase potkali ve dveřích a zvládli jsme rodinnou fotku! Táta tvrdí, že mu stydl čaj. 🫖", scena: "rodina",
      like: 21, srdce: 17, kom: [{ od: "Ben", text: "Já fotil. Dobrý, ne? 📷" }, { od: "Teta Jana", text: "Nejhezčí foto roku!" }] },
    { id: "b2b", den: 2, od: "tata", cas: "20:30", text: "Čaj byl studený. Fotka dobrá. Dál bez komentáře.",
      like: 15, srdce: 4, kom: [{ od: "Máma", text: "To je u tebe nejvyšší pochvala. 😊" }] },

    { id: "b3a", den: 3, od: "mama", cas: "9:20", text: "Včera bylo hlučno, dnes je ticho. I ticho patří k životu. Uvařím kakao. ☕", scena: "☕",
      like: 14, srdce: 13, kom: [{ od: "Soused Pavel", text: "Kakao zní skvěle." }] },
    { id: "b3b", den: 3, od: "tata", cas: "18:00", text: "Venku prší. Kdo chce, může jít na procházku. Nebo ne.", scena: "🌧️",
      like: 9, srdce: 1, kom: [{ od: "Máma", text: "Kdo chce, vezme deštník." }] },

    { id: "b4a", den: 4, od: "mama", cas: "7:10", text: "Autobus do školy už jede! Ráno bylo hektické, ale oběd bude dobrý. 🍲", scena: "🚌",
      like: 16, srdce: 11, kom: [{ od: "Teta Jana", text: "Přeju klidný den!" }] },
    { id: "b4b", den: 4, od: "tata", cas: "7:12", text: "Do školy autobusem. Ne v pyžamu. Bez diskuse. 🚌",
      like: 11, srdce: 0, kom: [{ od: "Ben", text: "To pyžamo bylo moje, nezlob se. 😅" }] },

    { id: "b5a", den: 5, od: "mama", cas: "10:00", text: "Slunce v obýváku, hezké světlo na fotky! Jen pozor, co všechno je vidět v pozadí. 🌤️", scena: "🪟",
      like: 18, srdce: 12, kom: [{ od: "Soused Pavel", text: "Na fotkách vždycky hledám sebe. 😄" }] },
    { id: "b5b", den: 5, od: "tata", cas: "17:40", text: "Adresu a jména na internet nedávat. Platí i pro rodinné fotky. Konec hlášení.",
      like: 13, srdce: 3, kom: [{ od: "Máma", text: "Táta má pravdu." }] },

    { id: "b6a", den: 6, od: "mama", cas: "7:30", text: "Dneska se hraje o Talent Week! Táta se tváří klidně, ale boty už přeleštil třikrát. 😄 Držíme palce!", scena: "👞",
      like: 33, srdce: 28, kom: [{ od: "Levandule o.s.", text: "Držíme palce! 🌿" }, { od: "Teta Jana", text: "Všichni myslíme na vás!" }] },
    { id: "b6b", den: 6, od: "tata", cas: "7:45", text: "Boty jsou čisté. Hodně štěstí, Sparky.",
      like: 25, srdce: 10, kom: [{ od: "Máma", text: "A tohle je vlastně dojemné. 🥹" }] },

    { id: "b7a", den: 7, od: "mama", cas: "16:00", text: "Týden je za námi. Večeře je v sedm a bez telefonů. Kdo chce, přinese příběh dne. 💛", scena: "rodina",
      like: 40, srdce: 35, kom: [{ od: "Ben", text: "Přijdu. Mám hlad. 🍝" }, { od: "Teta Jana", text: "To je krásný nápad." }] },
    { id: "b7b", den: 7, od: "tata", cas: "21:00", text: "Ať se dnes stane cokoliv, jsme tu. To je celé.",
      like: 30, srdce: 22, kom: [{ od: "Máma", text: "Lepší to říct nešlo. ❤️" }] }
  ];

  const reakce = {};  // id -> { like:bool, srdce:bool }  (jen lokálně)
  const komCache = {}; // id -> přidané komentáře ("Pěkné!" apod.)

  function sceneRodina(vzhled) {
    return '<div class="sb-rodina">' +
      av("mama", 56) + av("tata", 56) + av("sparky", 56, vzhled) + av("ben", 56) + "</div>";
  }

  function renderBook(den, vzhled) {
    const root = document.getElementById("sb-feed");
    if (!root) return;
    const lide = BOOK.filter((p) => p.den <= den);
    // novější dny nahoře, v rámci dne později zveřejněné výš
    lide.sort((a, b) => (b.den - a.den) || (b.cas.replace(":", "") - a.cas.replace(":", "")));
    let h = "";
    for (const p of lide) {
      const r = reakce[p.id] || (reakce[p.id] = { like: false, srdce: false });
      const komy = p.kom.map((k) =>
        '<div class="sb-kom">' + avJ(k.od, 26, vzhled) + '<div class="sb-kom-b"><b>' + esc(k.od) + "</b> " + esc(k.text) + "</div></div>"
      ).join("");
      const scena = p.scena
        ? '<div class="sb-scena sb-bg' + (p.den % 4) + '">' + (p.scena === "rodina" ? sceneRodina(vzhled) : '<span>' + p.scena + "</span>") + "</div>"
        : "";
      h += '<article class="sb-post" data-id="' + p.id + '">' +
        '<header class="sb-head">' + av(p.od, 40) +
        '<div class="sb-who"><b>' + JM[p.od] + '</b><small>Den ' + p.den + " · " + p.cas + " · 👥 rodina</small></div></header>" +
        '<p class="sb-text">' + esc(p.text) + "</p>" + scena +
        '<div class="sb-count"><span>👍 <b data-c="like">' + (p.like + (r.like ? 1 : 0)) + '</b>  ❤️ <b data-c="srdce">' + (p.srdce + (r.srdce ? 1 : 0)) + "</b></span><span>" + p.kom.length + (p.kom.length === 1 ? " komentář" : " komentáře") + "</span></div>" +
        '<div class="sb-akce"><button type="button" class="sb-btn' + (r.like ? " on" : "") + '" data-r="like">👍 To se mi líbí</button>' +
        '<button type="button" class="sb-btn' + (r.srdce ? " on" : "") + '" data-r="srdce">❤️ Srdíčko</button></div>' +
        '<div class="sb-koms">' + komy + "</div></article>";
    }
    root.innerHTML = h || '<p class="sb-prazdno">Zatím nic nového.</p>';
    root.querySelectorAll(".sb-btn").forEach((b) =>
      b.addEventListener("click", () => {
        const id = b.closest(".sb-post").dataset.id;
        const k = b.dataset.r;
        const r = reakce[id];
        r[k] = !r[k];
        b.classList.toggle("on", r[k]);
        const p = BOOK.find((x) => x.id === id);
        const c = b.closest(".sb-post").querySelector('[data-c="' + k + '"]');
        c.textContent = p[k] + (r[k] ? 1 : 0);
      })
    );
  }

  /* ================= SNAPSPARK: kámoši ================= */

  const KAMOSI = [
    { id: "ben", jmeno: "Ben" },
    { id: "mika", jmeno: "@mika.v" },
    { id: "terka", jmeno: "Terka" },
    { id: "dan", jmeno: "Dan" },
    { id: "nela", jmeno: "Nela" }
  ];
  const kamos = (id) => KAMOSI.find((k) => k.id === id);

  // bg: dva barevné přechody; e: velká scéna; d: drobné emoji kolem
  const SNAP = [
    { den: 1, od: "ben", cas: "7:22", e: "🚌", d: "💨 💨", bg: ["#f97316", "#7c2d12"], t: "autobus jel, já ne. 🚌💨" },
    { den: 1, od: "terka", cas: "8:10", e: "🍕", d: "😋", bg: ["#ef4444", "#7f1d1d"], t: "pizza k snídani. nesoudit." },
    { den: 1, od: "dan", cas: "23:05", e: "🎮", d: "⭐ 🕹️", bg: ["#6366f1", "#1e1b4b"], t: "ještě jedna hra a jdu spát. (nejdu)" },
    { den: 1, od: "nela", cas: "16:40", e: "📚", d: "✏️ 💤", bg: ["#14b8a6", "#134e4a"], t: "domácí úkol 0 %, motivace 0 %, nálada 100 %" },

    { den: 2, od: "ben", cas: "14:02", e: "☕", d: "🥐", bg: ["#a16207", "#451a03"], t: "kafe v kavárně. dospělost je drahá." },
    { den: 2, od: "mika", cas: "17:30", e: "☁️", d: "🌤️", bg: ["#60a5fa", "#1e3a8a"], t: "nebe nad městem. nic víc." },
    { den: 2, od: "terka", cas: "7:50", e: "🐶", d: "📄 🦴", bg: ["#f59e0b", "#78350f"], t: "pes mi snědl hotový úkol. vážně. mám svědky." },
    { den: 2, od: "dan", cas: "7:45", e: "🛹", d: "💥", bg: ["#10b981", "#064e3b"], t: "první pád dne: 7:45. rekord." },

    { den: 3, od: "ben", cas: "15:00", e: "🌧️", d: "☔ 📺", bg: ["#64748b", "#0f172a"], t: "prší. deka, seriál, žádné plány." },
    { den: 3, od: "nela", cas: "17:15", e: "🎧", d: "🎵 🎶", bg: ["#8b5cf6", "#2e1065"], t: "playlist na deštivý den. pošlu, kdo chce." },
    { den: 3, od: "dan", cas: "19:40", e: "🍜", d: "🔥 ✨", bg: ["#f59e0b", "#7c2d12"], t: "instantní nudle jako gurmánský zážitek." },
    { den: 3, od: "mika", cas: "6:30", e: "🌫️", d: "🌲", bg: ["#94a3b8", "#334155"], t: "mlha. jako moje nálada, jen hezčí." },

    { den: 4, od: "terka", cas: "7:18", e: "🚌", d: "😵 🎒", bg: ["#eab308", "#713f12"], t: "dvojka do školy zase plná. stojíme jak sardinky." },
    { den: 4, od: "ben", cas: "12:20", e: "🥪", d: "🤔 ❓", bg: ["#84cc16", "#365314"], t: "oběd ve škole. na talíři záhada." },
    { den: 4, od: "nela", cas: "8:00", e: "😴", d: "💤 💤", bg: ["#6366f1", "#1e1b4b"], t: "spala jsem čtyři hodiny. kafe, drž mě." },
    { den: 4, od: "dan", cas: "15:45", e: "🥔", d: "📸", bg: ["#d97706", "#451a03"], t: "zkoušel jsem filtr. vypadám jak brambora." },

    { den: 5, od: "mika", cas: "6:45", e: "🌅", d: "🕊️", bg: ["#fb7185", "#4c1d95"], t: "ráno bez filtru. i to se počítá." },
    { den: 5, od: "ben", cas: "13:10", e: "📷", d: "👀 🧺", bg: ["#0ea5e9", "#0c4a6e"], t: "nafotil jsem pozadí a vidím sousedovu prádelní šňůru. 😂" },
    { den: 5, od: "terka", cas: "16:30", e: "🧱", d: "🔒", bg: ["#a855f7", "#3b0764"], t: "moje oblíbená zeď. adresu ale nikdo nedostane." },
    { den: 5, od: "dan", cas: "7:30", e: "🎒", d: "📚 📚", bg: ["#ef4444", "#450a0a"], t: "batoh těžký jako moje budoucnost." },

    { den: 6, od: "nela", cas: "8:30", e: "⭐", d: "✨ 🎤", bg: ["#facc15", "#7e22ce"], t: "Talent Week! držím palce všem, co tam dnes jdou." },
    { den: 6, od: "ben", cas: "9:15", e: "🍿", d: "🎬 🪑", bg: ["#f97316", "#7c2d12"], t: "sedím v první řadě. popcorn mám." },
    { den: 6, od: "terka", cas: "10:00", e: "📣", d: "🙌 🎉", bg: ["#ec4899", "#831843"], t: "povzbuzuju, kdo to dnes nese. hlasitě." },
    { den: 6, od: "dan", cas: "8:50", e: "😬", d: "💦", bg: ["#22c55e", "#14532d"], t: "trému mám za celou třídu." },

    { den: 7, od: "ben", cas: "18:00", e: "🍝", d: "🍅 🧀", bg: ["#ef4444", "#7f1d1d"], t: "večeře u mě. bez kamer, jak jsem slíbil." },
    { den: 7, od: "terka", cas: "20:10", e: "🌙", d: "⭐ 💤", bg: ["#6366f1", "#1e1b4b"], t: "týden je za mnou. mám hlad a spoustu nevyřízených zpráv." },
    { den: 7, od: "mika", cas: "21:00", e: "🕊️", d: "☁️ ✨", bg: ["#a78bfa", "#2e1065"], t: "díky za dobrý týden. mějte se hezky." },
    { den: 7, od: "dan", cas: "11:00", e: "🛌", d: "💤 🙈", bg: ["#0ea5e9", "#1e3a8a"], t: "spím do oběda. nerušit." }
  ];

  const SNAP_REAKCE = ["🔥", "😂", "💀", "❤️"];
  const videno = {};    // klíč story -> true
  const snapR = {};     // klíč -> emoji

  const klic = (s) => s.den + s.od;

  function snapKarta(s) {
    const k = kamos(s.od);
    return '<div class="sn-scena" style="background:linear-gradient(160deg,' + s.bg[0] + "," + s.bg[1] + ')">' +
      '<span class="sn-deco">' + s.d + '</span><span class="sn-emoji">' + s.e + "</span></div>";
  }

  let aktDen = 1, aktVzhled = "kluk";
  let viewer = { seznam: [], i: 0 };

  function renderSnap(den, vzhled) {
    aktDen = den; aktVzhled = vzhled;
    const row = document.getElementById("sn-kruhy");
    const feed = document.getElementById("sn-feed");
    if (!row || !feed) return;
    const dnes = SNAP.filter((s) => s.den === den);
    row.innerHTML = dnes.map((s, i) => {
      const k = kamos(s.od);
      return '<button type="button" class="sn-kruh' + (videno[klic(s)] ? " videno" : "") + '" data-i="' + i + '">' +
        '<span class="sn-ring">' + av(s.od, 54) + "</span><span class=\"sn-jm\">" + esc(k.jmeno) + "</span></button>";
    }).join("");
    row.querySelectorAll(".sn-kruh").forEach((b) =>
      b.addEventListener("click", () => otevriStory(dnes, +b.dataset.i))
    );
    const vse = SNAP.filter((s) => s.den <= den).sort((a, b) => (b.den - a.den) || (b.cas.replace(":", "") - a.cas.replace(":", "")));
    feed.innerHTML = vse.map((s) => {
      const k = kamos(s.od);
      const r = snapR[klic(s)];
      return '<article class="sn-post" data-k="' + klic(s) + '">' +
        '<header class="sn-head">' + av(s.od, 36) + '<div><b>' + esc(k.jmeno) + "</b><small>" + (s.den === den ? "dnes" : "den " + s.den) + " · " + s.cas + "</small></div></header>" +
        snapKarta(s) + '<p class="sn-t">' + esc(s.t) + "</p>" +
        '<div class="sn-rea">' + SNAP_REAKCE.map((e) => '<button type="button" class="sn-r' + (r === e ? " on" : "") + '" data-e="' + e + '">' + e + "</button>").join("") + "</div></article>";
    }).join("");
    feed.querySelectorAll(".sn-post").forEach((art) => {
      art.querySelectorAll(".sn-r").forEach((b) =>
        b.addEventListener("click", () => {
          const kl = art.dataset.k;
          snapR[kl] = snapR[kl] === b.dataset.e ? null : b.dataset.e;
          art.querySelectorAll(".sn-r").forEach((x) => x.classList.toggle("on", x.dataset.e === snapR[kl]));
        })
      );
    });
  }

  function otevriStory(seznam, i) {
    viewer = { seznam: seznam, i: i };
    ukazStory();
    document.getElementById("sn-viewer").classList.remove("hidden");
  }

  function ukazStory() {
    const s = viewer.seznam[viewer.i];
    if (!s) return zavriStory();
    videno[klic(s)] = true;
    const k = kamos(s.od);
    const v = document.getElementById("sn-viewer");
    const r = snapR[klic(s)];
    v.style.background = "linear-gradient(160deg," + s.bg[0] + "," + s.bg[1] + ")";
    document.getElementById("sn-v-bars").innerHTML = viewer.seznam.map((_, j) =>
      '<i class="' + (j < viewer.i ? "hotovo" : j === viewer.i ? "ted" : "") + '"></i>').join("");
    document.getElementById("sn-v-who").innerHTML = av(s.od, 34) + "<div><b>" + esc(k.jmeno) + "</b><small>dnes · " + s.cas + "</small></div>";
    document.getElementById("sn-v-scena").innerHTML = '<span class="sn-deco big">' + s.d + '</span><span class="sn-emoji big">' + s.e + "</span>";
    document.getElementById("sn-v-text").textContent = s.t;
    document.querySelectorAll("#sn-v-rea .sn-r").forEach((b) => b.classList.toggle("on", b.dataset.e === r));
  }

  function zavriStory() {
    document.getElementById("sn-viewer").classList.add("hidden");
    renderSnap(aktDen, aktVzhled);
  }

  function dalsi(d) {
    const i = viewer.i + d;
    if (i < 0) { ukazStory(); return; }
    if (i >= viewer.seznam.length) { zavriStory(); return; }
    viewer.i = i;
    ukazStory();
  }

  function initSnap() {
    const v = document.getElementById("sn-viewer");
    if (!v) return;
    v.querySelector("#sn-v-zavrit").addEventListener("click", (e) => { e.stopPropagation(); zavriStory(); });
    v.querySelector("#sn-v-prev").addEventListener("click", () => dalsi(-1));
    v.querySelector("#sn-v-next").addEventListener("click", () => dalsi(1));
    v.querySelectorAll("#sn-v-rea .sn-r").forEach((b) =>
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        const s = viewer.seznam[viewer.i];
        snapR[klic(s)] = snapR[klic(s)] === b.dataset.e ? null : b.dataset.e;
        v.querySelectorAll("#sn-v-rea .sn-r").forEach((x) => x.classList.toggle("on", x.dataset.e === snapR[klic(s)]));
      })
    );
  }

  document.addEventListener("DOMContentLoaded", initSnap);
  if (document.readyState !== "loading") initSnap();

  window.SOCIALNI = { renderBook: renderBook, renderSnap: renderSnap, zavriStory: zavriStory };
})();
