/* ============================================================
   SPArK — telefon: scény dnů 2–7 (stejný zážitek jako den 1)
   Hra pošle aktuální scénu (id, čas, volby). Telefon:
     1) ohlásí ji oznámením (banner),
     2) po klepnutí otevře správnou aplikaci podle návrhu TSCENY[id]:
        kamera  — klikací předměty ve fotoaparátu (každá volba = jeden předmět)
        chat    — zprávy od kontaktu, odpovědi jako volby, psaní se animuje
        komentar— komentář ve Sparkgramu, odpovědi jako volby
        panel   — karta v aplikaci s řádky (sledování, nabídky, upozornění…)
     3) po volbě pošle hře {type:"scena-volba"}; dopady počítá hra, hráč je nevidí.
   Návrhy scén jsou v sceny-den2.js … sceny-den7.js (window.TSCENY).
   ============================================================ */
"use strict";

window.TSCENY = window.TSCENY || {};

let hostScena = null;        // scéna, kterou hra právě čeká
let hostScenaId = null;      // poslední ohlášená scéna
let hostScenaHotova = false; // volba už odeslána
let hostScenaAkt = null;     // { sc, d } — rozehraná scéna
let hostScenaTimer = null;
const scenaChaty = {};       // jméno → bubliny z odehraných scén (do Zpráv)

const MISTA = ["pokoj", "kuchyn", "skola", "chodba", "autobus", "ulice", "park", "kavarna", "studio", "jidelna", "hriste", "vecer"];

function hostNavrh(sc) {
  const d = window.TSCENY[sc.id];
  if (d) return d;
  // záloha: scéna bez návrhu se ukáže jako karta s volbami
  return { typ: "panel", app: "instaspark", nadpis: sc.nazev, uvod: sc.text || "", radky: [] };
}

function hostScenaNastav(s) {
  if (!s) { hostScena = null; return; }
  if (hostScenaId === s.id) { hostScena = s; return; }
  hostScena = s;
  hostScenaId = s.id;
  hostScenaHotova = false;
  hostScenaAkt = null;
  clearTimeout(hostScenaTimer);
  hostScenaTimer = setTimeout(hostScenaOznam, 700);
}

/* oznámení: banner nahoře + zvuk + zachvění */
function hostScenaOznam() {
  if (!hostScena || hostScenaHotova) return;
  const d = hostNavrh(hostScena);
  setClock(hostScena.cas || "");
  const b = d.banner || {};
  $("#notif-icon").textContent = b.icon || "📋";
  $("#notif-text").textContent = b.text || hostScena.ukol || hostScena.nazev;
  const banner = $("#notif-banner");
  banner.classList.remove("hidden", "vibruj");
  void banner.offsetWidth;
  banner.classList.add("vibruj");
  soundDing();
  hostUkolyBadge(true);
  banner.onclick = () => {
    banner.classList.add("hidden");
    banner.onclick = null;
    hostScenaAktivuj();
  };
  banner.onkeydown = (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); banner.onclick(); }
  };
}

/* po návratu na plochu se nevyřízený úkol připomene znovu */
function hostScenaPripomen() {
  if (hostScena && !hostScenaHotova) hostScenaOznam();
}

function hostScenaAktivuj() {
  if (!hostScena || hostScenaHotova) return;
  $("#notif-banner").classList.add("hidden");
  $("#notif-banner").onclick = null;
  hostUkolyBadge(false);
  const sc = hostScena;
  const d = hostNavrh(sc);
  const znovu = !!hostScenaAkt;
  hostScenaAkt = { sc, d };
  setClock(sc.cas || "");
  if (d.typ === "kamera") hostKamera(znovu);
  else if (d.typ === "chat") hostChat(znovu);
  else if (d.typ === "komentar") hostKomentar(znovu);
  else hostPanel(znovu);
}

/* obnovení rozehrané scény, když hráč z aplikace odejde a vrátí se */
function hostScenaObnov(app) {
  let a = hostScenaAkt;
  if (!a && hostScena && !hostScenaHotova) {
    // úkol ještě nebyl otevřen z oznámení: otevření správné aplikace ho spustí
    const t0 = hostNavrh(hostScena).typ;
    const shoda = (app === "kamera" && t0 === "kamera") || (app === "zpravy" && t0 === "chat") ||
      (app === "instaspark" && (t0 === "komentar" || t0 === "panel"));
    if (shoda) { hostScenaAktivuj(); return true; }
  }
  if (!a || hostScenaHotova) return false;
  const t = a.d.typ;
  if (app === "kamera" && t === "kamera") { hostKamera(true); return true; }
  if (app === "zpravy" && t === "chat") { hostChat(true); return true; }
  if (app === "instaspark" && (t === "komentar" || t === "panel") && (t === "komentar" || (a.d.app || "instaspark") === "instaspark")) {
    if (t === "komentar") hostKomentar(true); else hostPanel(true);
    return true;
  }
  return false;
}

function hostVyber(volba) {
  if (hostScenaHotova || !hostScenaAkt) return;
  hostScenaHotova = true;
  const id = hostScenaAkt.sc.id;
  hostScenaAkt = null;
  $("#notif-banner").classList.add("hidden");
  toHost({ type: "scena-volba", id, volba });
}

function voleb(sc) { return sc.volby || []; }

/* ---------------- KAMERA ---------------- */

function hostKamera(znovu) {
  const { sc, d } = hostScenaAkt;
  const scene = $("#scene");
  scene.querySelectorAll(".scene-obj, .scene-decor").forEach((n) => n.remove());
  const mist = MISTA.indexOf(d.mist) >= 0 ? d.mist : "pokoj";
  const wall = $(".scene-wall"), desk = $(".scene-desk");
  [wall, desk].forEach((e) => {
    e.className = e.className.split(" ").filter((c) => !/^(kavana|m-)/.test(c)).join(" ") + " m-" + mist;
  });
  for (const o of d.objekty || []) {
    const volba = voleb(sc).find((v) => v.id === o.volba);
    if (!volba) continue;
    const el = document.createElement("button");
    el.type = "button";
    el.className = "scene-obj scene-obj-host";
    el.style.left = o.x;
    el.style.top = o.y;
    el.dataset.volba = o.volba;
    el.setAttribute("aria-label", o.label);
    el.innerHTML = '<span class="scene-obj-emoji">' + o.emoji + '</span><span class="scene-obj-label">' + o.label + "</span>";
    el.addEventListener("click", () => hostFoto(o, volba, el));
    scene.appendChild(el);
  }
  $("#scene-hint").textContent = "Klepni na předmět, který chceš vyfotit.";
  ukazZadani({ ukol: sc.ukol || sc.nazev, co: d.hint || "", proc: sc.text || "" });
  $("#scene-choices").classList.add("hidden");
  $("#cam-mode").textContent = sc.cas || "";
  showScreen("kamera");
  if (!znovu) soundOpen();
}

function hostFoto(o, volba, el) {
  if (!hostScenaAkt) return;
  el.classList.remove("shot");
  void el.offsetWidth;
  el.classList.add("shot");
  soundShutter();
  const flash = $("#flash");
  flash.classList.remove("go");
  void flash.offsetWidth;
  flash.classList.add("go");
  $("#cam-mode").textContent = "fotka ✦";
  setTimeout(() => hostNahled(o, volba), 240);
}

function hostNahled(o, volba) {
  const d = hostScenaAkt && hostScenaAkt.d;
  if (!d) return;
  const frame = $("#photo-frame");
  frame.className = "photo-frame foto-host m-" + (MISTA.indexOf(d.mist) >= 0 ? d.mist : "pokoj");
  frame.innerHTML = '<div class="foto-host-emoji">' + o.emoji + '</div><div class="foto-host-popis">' + o.label + "</div>";
  $("#photo-caption").textContent = volba.post ? volba.post.caption : volba.text;
  const actions = $("#photo-actions");
  actions.innerHTML = "";
  const ok = document.createElement("button");
  ok.className = "btn-primary";
  ok.textContent = volba.post ? "📤 Zveřejnit na Sparkgramu" : "✔️ Potvrdit";
  ok.addEventListener("click", () => { closePhotoViewer(); hostVyber(volba.id); });
  actions.appendChild(ok);
  const close = document.createElement("button");
  close.className = "btn-primary";
  close.style.background = "var(--card-2)";
  close.style.boxShadow = "none";
  close.textContent = "Vybrat jinak";
  close.addEventListener("click", () => { closePhotoViewer(); $("#cam-mode").textContent = (hostScenaAkt && hostScenaAkt.sc.cas) || ""; });
  actions.appendChild(close);
  $("#photo-viewer").classList.remove("hidden");
}

/* ---------------- CHAT ---------------- */

function psaniBublina() {
  const t = document.createElement("div");
  t.className = "bubble theirs psani";
  t.innerHTML = "<i></i><i></i><i></i>";
  return t;
}

function hostChat(znovu) {
  const { sc, d } = hostScenaAkt;
  const od = d.od || "Neznámý";
  showScreen("zpravy");
  const tabs = $("#chat-tabs");
  tabs.innerHTML = "";
  const tab = document.createElement("button");
  tab.className = "chat-tab active";
  tab.innerHTML = window.avatarPodleJmena(od, 24, state.vzhled) + od + ' <span class="dot">●</span>';
  tabs.appendChild(tab);
  $("#chat-title").textContent = od;
  const log = $("#chat-log");
  log.innerHTML = "";
  const kont = document.createElement("div");
  kont.className = "chat-kontakt";
  kont.innerHTML = window.avatarPodleJmena(od, 40, state.vzhled) + "<div><b>" + od + "</b><small>" + (d.podtitul || "") + "</small></div>";
  log.appendChild(kont);
  const sep = document.createElement("div");
  sep.className = "day-sep";
  sep.textContent = "dnes";
  log.appendChild(sep);
  const act = $("#chat-actions");
  act.classList.add("hidden");
  act.innerHTML = "";
  const scroll = () => { const s = log.parentElement; s.scrollTop = s.scrollHeight; };

  const zpravy = d.zpravy || [];
  const bubliny = [];
  let i = 0;
  const dalsi = () => {
    if (!hostScenaAkt || hostScenaAkt.sc.id !== sc.id) return;
    if (i >= zpravy.length) { nabidkaOdpovedi(); return; }
    const p = psaniBublina();
    log.appendChild(p);
    scroll();
    setTimeout(() => {
      if (p.parentNode) p.parentNode.removeChild(p);
      const b = document.createElement("div");
      b.className = "bubble theirs pop";
      b.innerHTML = zpravy[i] + '<span class="bubble-meta">' + (sc.cas || "") + "</span>";
      log.appendChild(b);
      bubliny.push(b);
      soundDing();
      scroll();
      i++;
      setTimeout(dalsi, 450);
    }, znovu ? 150 : 900 + Math.min(900, String(zpravy[i]).length * 14));
  };

  const nabidkaOdpovedi = () => {
    act.classList.remove("hidden");
    act.innerHTML = "";
    const p = document.createElement("div");
    p.className = "ctx-panel";
    const list = document.createElement("div");
    list.className = "choice-list";
    for (const v of voleb(sc)) {
      const bt = document.createElement("button");
      bt.className = "choice-btn";
      bt.textContent = v.text;
      bt.addEventListener("click", () => odpovez(v));
      list.appendChild(bt);
    }
    p.appendChild(list);
    act.appendChild(p);
    scroll();
  };

  const odpovez = (v) => {
    act.classList.add("hidden");
    act.innerHTML = "";
    const text = (d.odpoved && d.odpoved[v.id]) || v.text;
    const m = document.createElement("div");
    m.className = "bubble mine pop";
    m.innerHTML = text + '<span class="bubble-meta">' + (sc.cas || "") + "</span>";
    log.appendChild(m);
    soundDing();
    scroll();
    const reakce = d.reakce && d.reakce[v.id];
    const zaznam = zpravy.map((t) => ({ who: "theirs", text: t, time: sc.cas || "" }))
      .concat([{ who: "mine", text, time: sc.cas || "" }]);
    const konec = () => {
      if (reakce) zaznam.push({ who: "theirs", text: reakce, time: sc.cas || "" });
      scenaChaty[od] = (scenaChaty[od] || []).concat(zaznam);
      setTimeout(() => hostVyber(v.id), 900);
    };
    if (reakce) {
      setTimeout(() => {
        const p = psaniBublina();
        log.appendChild(p);
        scroll();
        setTimeout(() => {
          if (p.parentNode) p.parentNode.removeChild(p);
          const b = document.createElement("div");
          b.className = "bubble theirs pop";
          b.innerHTML = reakce + '<span class="bubble-meta">' + (sc.cas || "") + "</span>";
          log.appendChild(b);
          soundDing();
          scroll();
          konec();
        }, 1100);
      }, 600);
    } else konec();
  };

  if (!znovu) soundOpen();
  dalsi();
}

/* ---------------- KOMENTÁŘ ---------------- */

function hostKomentar(znovu) {
  const { sc, d } = hostScenaAkt;
  showScreen("instaspark");
  renderFeed();
  const panels = $("#ig-panels");
  panels.innerHTML = "";
  const p = document.createElement("div");
  p.className = "ctx-panel host-karta";
  const post = d.post || {};
  p.innerHTML =
    (post.emoji ? '<div class="host-post"><span class="host-post-emoji">' + post.emoji + '</span><span class="host-post-popis">' + (post.caption || "") + "</span></div>" : "") +
    '<div class="host-komentar pop">' + window.avatarPodleJmena(d.od || "", 26, state.vzhled) +
    '<div><b>' + (d.od || "") + "</b><span>" + (d.text || "") + "</span></div></div>";
  const list = document.createElement("div");
  list.className = "choice-list";
  for (const v of voleb(sc)) {
    const b = document.createElement("button");
    b.className = "choice-btn";
    b.textContent = v.text;
    b.addEventListener("click", () => {
      list.querySelectorAll("button").forEach((x) => (x.disabled = true));
      const text = d.odpoved && d.odpoved[v.id];
      if (text) {
        const r = document.createElement("div");
        r.className = "host-komentar mine pop";
        r.innerHTML = '<div><b>@sparky</b><span>' + text + "</span></div>";
        p.insertBefore(r, list);
        soundDing();
      }
      setTimeout(() => hostVyber(v.id), text ? 1100 : 500);
    });
    list.appendChild(b);
  }
  p.appendChild(list);
  panels.appendChild(p);
  if (!znovu) { soundOpen(); soundDing(); }
}

/* ---------------- PANEL (karta v aplikaci) ---------------- */

function hostPanel(znovu) {
  const { sc, d } = hostScenaAkt;
  const app = d.app || "instaspark";
  const obrazovka = app === "zpravy" ? "zpravy" : app;
  if (app === "instaspark") {
    showScreen("instaspark");
    renderFeed();
    kartaDo($("#ig-panels"));
  } else {
    showScreen(obrazovka);
    const host = $("#screen-" + obrazovka + " .app-scroll");
    let box = $("#host-karta-box");
    if (box) box.remove();
    box = document.createElement("div");
    box.id = "host-karta-box";
    host.insertBefore(box, host.firstChild);
    kartaDo(box);
  }
  function kartaDo(cil) {
    cil.innerHTML = "";
    const p = document.createElement("div");
    p.className = "ctx-panel host-karta";
    let html = "<h4>" + (d.nadpis || sc.nazev) + "</h4><p>" + (d.uvod || "") + "</p>";
    if ((d.radky || []).length) {
      html += '<div class="sugg-list host-radky">' +
        d.radky.map((r) => '<div class="sugg-row"><span class="sugg-av">' + (r.emoji || "") + "</span>" + r.text +
          (r.tag ? '<span class="sugg-more">' + r.tag + "</span>" : "") + "</div>").join("") + "</div>";
    }
    p.innerHTML = html;
    const list = document.createElement("div");
    list.className = "choice-list";
    for (const v of voleb(sc)) {
      const b = document.createElement("button");
      b.className = "choice-btn";
      b.textContent = v.text;
      b.addEventListener("click", () => {
        list.querySelectorAll("button").forEach((x) => (x.disabled = true));
        b.classList.add("vybrana");
        soundDing();
        setTimeout(() => hostVyber(v.id), 600);
      });
      list.appendChild(b);
    }
    p.appendChild(list);
    cil.appendChild(p);
  }
  if (!znovu) { soundOpen(); soundDing(); }
}

/* ---------------- ÚKOLY: dnešní plán, odznak, výsledek ---------------- */

/* červená tečka na ikoně Úkolů, dokud hráč nový úkol neotevře */
function hostUkolyBadge(zap) {
  const app = document.querySelector(".app[data-app='den']");
  if (!app) return;
  let b = app.querySelector(".app-badge");
  if (!b) { b = document.createElement("span"); b.className = "app-badge hidden"; app.appendChild(b); }
  b.classList.toggle("hidden", !zap);
}

const HOST_KAM = { kamera: "galerie", chat: "zpravy", komentar: "instaspark" };

/* řádky dnešních úkolů v aplikaci Úkoly; klepnutí vede na místo, kde se úkol plní */
function hostPlanRadky(list) {
  const p = state.denPlan;
  if (!p || !p.polozky || !p.polozky.length) return;
  const h = document.createElement("li");
  h.className = "den-nadpis";
  h.textContent = "Den " + p.den + " · dnešní úkoly";
  list.appendChild(h);
  p.polozky.forEach((u, i) => {
    const hotovo = i < p.idx || (i === p.idx && p.hotovoAkt) || p.konec;
    const aktivni = i === p.idx && !p.hotovoAkt && !p.konec;
    const d = window.TSCENY[u.id] || {};
    const ikona = (d.banner && d.banner.icon) || "📋";
    let jdeKam = null;
    if (aktivni) {
      jdeKam = () => {
        if (hostScena && hostScena.id === u.id && !hostScenaHotova) hostScenaAktivuj();
        else toast("Úkol se právě načítá.", 1600);
      };
    } else if (hotovo) {
      const app = d.typ === "panel" ? (d.app || "instaspark") : (HOST_KAM[d.typ] || "instaspark");
      jdeKam = () => { openApp(app); state.zpet = "den"; };
    }
    const li = radekKalendare(u.cas, ikona, u.nazev, jdeKam, hotovo, aktivni);
    const sub = document.createElement("span");
    sub.className = "m-sub";
    sub.textContent = u.ukol || "";
    li.querySelector(".m-title").appendChild(sub);
    list.appendChild(li);
  });
}

/* výsledek volby: karta nad telefonem, dál se jde tlačítkem */
function hostVysledek(d) {
  let box = $("#host-vysledek");
  if (!box) {
    box = document.createElement("div");
    box.id = "host-vysledek";
    box.className = "host-vysledek hidden";
    $("#phone").appendChild(box);
  }
  const kom = (d.komentar || []).map((k) =>
    '<div class="hv-kom"><b>@' + String(k.uzivatel || "").replace(/^@/, "") + "</b> " + k.text + "</div>").join("");
  box.innerHTML =
    '<div class="hv-karta">' +
    '<div class="hv-kick">' + (d.nazev || "") + "</div>" +
    "<p>" + d.vysledek + "</p>" + kom +
    '<button type="button" class="btn-primary btn-wide hv-dal">' + (d.posledni ? "Zavřít den" : "Pokračovat") + "</button>" +
    "</div>";
  box.classList.remove("hidden");
  soundGood();
  box.querySelector(".hv-dal").addEventListener("click", () => {
    box.classList.add("hidden");
    toHost({ type: "scena-dal" });
  });
}
