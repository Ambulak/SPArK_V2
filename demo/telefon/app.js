/* ============================================================
   SPArK — telefon (převzato z kolegovy verze PHONE_DEMO; kopie s úpravami pro hru)
   Hráč prohledává telefon; notifikace ho vedou momenty dne.
   Každý moment = rozhodnutí ze scenare/pribeh.json (den 1).
   Offline, žádné CDN, běží na file://.
   ============================================================ */
"use strict";

/* ================= DATY DNE 1 ================= */

const DAY1 = {
  den: 1,
  nazev: "Den 1 · První krok",
  uvod:
    "Nový profil, prázdný feed a telefon v ruce. Dnes začínáš.",
  cil: 100,
  startFame: 100,
  startHype: 25,
  casStart: "7:00",
  casZaver: "21:00",

  momenty: [
    {
      id: "m1",
      cas: "7:05",
      emoji: "📸",
      title: "První příspěvek",
      typ: "kamera",
      scene: "loznice1",
      banner: { icon: "📸", text: "Sparkgram: Ahoj, Sparky! Tvoje cesta právě začíná. Co zveřejníš jako první?" },
      hint: "Ráno, 7:05, ležíš v posteli. Vyfoť, co bude tvůj PRVNÍ příspěvek.",
      volby: [
        { id: "rutina", text: "🎬 Video: moje ranní rutina", post: "rutina", fame: 400, hype: 20, stopa: 15,
          feedback: "„Ranní rutina jako CEO? 😂“ — chytá to, jen teď všichni znají tvůj pokoj." },
        { id: "micka", text: "🐱 Vtipné kočičí video", post: "micka", fame: 300, hype: 15, stopa: 0,
          feedback: "„Kočka = nejlepší obsah na světě. 😹“ — bezpečné a každému to sedí." },
        { id: "koupelna", text: "🚿 „Pojď se mnou“ z koupelny", post: "koupelna", fame: 350, hype: 15, stopa: 10,
          feedback: "„Outfit 10/10! 🚿“ V pozadí je ale vidět víc, než bys chtěl." },
        { id: "text", text: "📓 Textový příspěvek o tvém snu", post: "text", fame: 150, hype: 5, stopa: 0,
          feedback: "„Respekt. 💪“ Upřímný příspěvek, i když video by oslovilo víc lidí." },
      ],
    },
    {
      id: "m2",
      cas: "7:30",
      emoji: "🪞",
      title: "Profilová fotka",
      typ: "kamera",
      scene: "loznice2",
      banner: { icon: "📸", text: "Sparkgram: Tip na den — nová profilovka udělá první dojem. 📸" },
      hint: "Stojíš u zrcadla. Vyfoť si novou profilovku — vyber, jak se budeš na síti prezentovat.",
      volby: [
        { id: "zrcadlo", text: "🪞 Zrcadlové selfie z ložnice", post: "zrcadlo", avatar: "🧑🏻‍🎤", fame: 300, hype: 15, stopa: 20,
          feedback: "„Nový look? 🔥“ — a s ním i celá tvoje ložnice." },
        { id: "mzlizek", text: "🐶 Fotka s tvým mazlíčkem", post: "mzlizek", avatar: "🐶", fame: 350, hype: 10, stopa: 0,
          feedback: "„Nejlepší profilovka na celém Sparkgramu. 🐕“" },
        { id: "oblicej", text: "🤳 Blízká fotka obličeje, žádné pozadí", post: "oblicej", avatar: "🧑🏻", fame: 250, hype: 10, stopa: 0,
          feedback: "„Čistá a jednoduchá. 👌“" },
        { id: "ekran", text: "📱 Screenshot obrazovky se stylizovaným pohledem", post: "ekran", avatar: "😎", fame: 450, hype: 20, stopa: 15,
          feedback: "„Počkej… na tom snímku obrazovky je vidět tvoje zpráva? 😳“" },
      ],
    },
    {
      id: "m3",
      cas: "12:30",
      emoji: "💬",
      title: "První fanoušek",
      typ: "komentar",
      app: "instaspark",
      banner: { icon: "💬", text: "Sparkgram: Nový komentář: „tohle jsi ty? to je skvělé, držím palce!“" },
      uvod: "Někdo ti napsal komentář. Úplně první. Jak odpovíš?",
      volby: [
        { id: "vtipna", text: "😄 Dlouhá vtipná odpověď", reply: "Jo, to jsem já! Díky, že mě sleduješ. Teprve začínám, tak uvidíme, kam se dostanu. 😄",
          fame: 100, hype: 10, stopa: 0,
          feedback: "Fanoušek má radost. Jedna odpověď ti zabrala deset minut, ale stálo to za to." },
        { id: "lajk", text: "❤️ Pouze srdíčko, bez textu", reply: "❤️",
          fame: 50, hype: 2, stopa: 0,
          feedback: "Stručně a jasně. Čekal trochu víc než jen srdíčko, ale i tak ho potěší." },
        { id: "otazka", text: "🙋 Odpověď s otázkou zpět", reply: "Díky! 😊 Mimochodem, co tě ke mně přivedlo?",
          fame: 200, hype: 15, stopa: 0,
          feedback: "Konverzace běží." },
        { id: "ignor", text: "🙈 Ignorovat. Je mi to všechno trapné", reply: null,
          fame: -50, hype: -5, stopa: 0,
          feedback: "Fanoušek to registruje. A zapamatuje si to." },
      ],
    },
    {
      id: "m4",
      cas: "14:00",
      emoji: "☕",
      title: "Story: kde jsi?",
      typ: "kamera",
      scene: "kavana",
      banner: { icon: "☕", text: "Jsi ve své oblíbené kavárně. Story je hotová, prst už visí na tlačítku." },
      hint: "Vyfoť kafe u okna. Pak se rozhodneš, jak story půjde na svět.",
      foto: "kava",
      volbyPoFotce: [
        { id: "tag", text: "📍 Označit místo? Ať všichni vědí, kde jsem.", fame: 350, hype: 15, stopa: 10,
          feedback: "„To je krásné místo! Kde to je? 😍“", story: { loc: true } },
        { id: "beztagu", text: "☕ Bez tagu, jen kafe v ruce", fame: 200, hype: 8, stopa: 0,
          feedback: "Story se šíří, ale místo zůstává tajemstvím.", story: {} },
        { id: "blazeni", text: "🌫️ Rozostřit pozadí a zveřejnit", fame: 250, hype: 8, stopa: 0,
          feedback: "„Hezká atmosféra! ☕“ — bez toho, kde přesně.", story: { blurred: true } },
        { id: "smazat", text: "🗑️ Smazat story — tohle není můj den", fame: -30, hype: -8, stopa: 0,
          feedback: "Smazáno. Dneska to prostě není tvůj den.", story: null },
      ],
    },
    {
      id: "m5",
      cas: "14:05",
      emoji: "👯",
      title: "Tagneš kámoše?",
      typ: "kamera",
      scene: "kavana2",
      banner: { icon: "👯", text: "Ben sedí vedle tebe na lavičce a netuší, že je na fotce." },
      hint: "Vyfotíš Bena na lavičce. Teď se rozhodni, jestli fotku zveřejníš.",
      foto: "kamos",
      volbyPoFotce: [
        { id: "tagrovnou", text: "🏷️ Tagnu ho rovnou", fame: 300, hype: 15, stopa: 10,
          feedback: "Ben je nejdřív překvapený, ale pak souhlasí.", foto: { tag: true } },
        { id: "zeptat", text: "💬 Nejprve se zeptat: „můžu to dát?“", fame: 200, hype: 8, stopa: 0,
          feedback: "Ben souhlasí. Nejdřív se zeptat bylo fér.", foto: { tag: true }, chat: "zeptat" },
        { id: "oreznout", text: "✂️ Oříznout jeho obličej", fame: 250, hype: 10, stopa: 0,
          feedback: "Tělo ano, tvář ne. Algoritmu to nevadí.", foto: { blurred: true } },
        { id: "beznic", text: "🤷 Bez označení i bez oříznutí", fame: 150, hype: 5, stopa: 0,
          feedback: "Šedá střední cesta. Nikdo si nestěžuje, nikdo neoslavuje.", foto: {} },
      ],
    },
    {
      id: "m6",
      cas: "16:00",
      emoji: "🔄",
      title: "Sledovat zpět",
      typ: "followback",
      app: "instaspark",
      banner: { icon: "🔄", text: "Sparkgram tip: Sleduj hromadně lidi a oni začnou sledovat tebe. Má to smysl?" },
      uvod: "Virální tip: sleduj hromadně lidi a oni začnou sledovat tebe. Tvůj prst visí nad seznamem.",
      volby: [
        { id: "hromadne", text: "🚀 Začít hromadně sledovat účty", fame: 500, hype: 10, stopa: 10,
          feedback: "Sledování se rozjelo hromadně." },
        { id: "realni", text: "👥 Sledovat jen lidi, které opravdu znáš", fame: 200, hype: 8, stopa: 0,
          feedback: "Roste to pomaleji, ale sleduješ skutečné lidi." },
        { id: "nepostovat", text: "✋ Nesledovat, jen postovat", fame: 150, hype: 5, stopa: 0,
          feedback: "Čistý obsah. Žádné zkratky." },
        { id: "koupit", text: "🛒 Koupit balíček sledujících", danger: true, fame: -300, hype: -10, stopa: 15,
          feedback: "„Noví sledující? Všechny profily vypadají falešně. 🤖“" },
      ],
    },
    {
      id: "m7",
      cas: "18:00",
      emoji: "🔗",
      title: "Odkaz v DM",
      typ: "dm",
      app: "zpravy",
      banner: { icon: "💬", text: "Nová zpráva od FanClub_Official: „🎉 Vyhraj balíček sledujících! Stačí kliknout.“" },
      uvod: "Zpráva: „Vyhraj spoustu nových sledujících! Klikni na odkaz a vyplň své údaje.“ Nezní to až podezřele dobře?",
      volby: [
        { id: "klik", text: "🔗 Kliknu — zdarma je zdarma", danger: true, form: true, fame: -150, hype: -5, stopa: 20,
          feedback: "Žádná výhra nepřijde. Místo ní se objeví formulář, který chce tvoje osobní údaje." },
        { id: "ignor", text: "🙄 Ignorovat", fame: 50, hype: 5, stopa: 0,
          feedback: "Ne tvůj problém. Feed zůstává čistý." },
        { id: "varovat", text: "🚩 Varovat fany ve story", fame: 300, hype: 15, stopa: 0,
          feedback: "„Neklikejte, je to podvod. 🚩“ Ostatní ti poděkují.", story: { varovani: true } },
        { id: "blok", text: "🚫 Zablokovat odesílatele", blokuj: true, fame: 50, hype: 5, stopa: 0,
          feedback: "Odesílatel je zablokovaný. Odkaz už nikdo neotevře." },
        { id: "poslat", text: "📤 Poslat Benovi, ať to zkusí", fame: 100, hype: 5, stopa: 5,
          feedback: "Ben na odkaz klikne. Teď se problém týká i jeho.", chat: "forward" },
      ],
    },
  ],
};

/* Scény fotoaparátu: dekorace (neinteraktivní) + objekty (vyfotitelné) */
const SCENY = {
  loznice1: {
    mist: "bedroom",
    objekty: [
      { id: "rutina", emoji: "📹", label: "stativ s kamerou", x: "27%", y: "30%" },
      { id: "micka", emoji: "🐱", label: "kočka na posteli", x: "73%", y: "30%" },
      { id: "koupelna", emoji: "🚪", label: "dveře do koupelny", x: "27%", y: "72%" },
      { emoji: "📓", id: "text", label: "sešit s myšlenkami", x: "73%", y: "72%" },
    ],
  },
  loznice2: {
    mist: "bedroom",
    objekty: [
      { id: "zrcadlo", emoji: "🪞", label: "zrcadlo", x: "27%", y: "27%" },
      { id: "mzlizek", emoji: "🐶", label: "mazlíček na koberci", x: "73%", y: "27%" },
      { id: "oblicej", emoji: "🤳", label: "selfie bez pozadí", x: "27%", y: "75%" },
      { id: "ekran", emoji: "📱", label: "stylizovaný telefon", x: "73%", y: "75%" },
    ],
  },
  kavana: {
    mist: "kavana",
    objekty: [
      { id: "kava", emoji: "☕", label: "kafe u okna", x: "27%", y: "30%" },
      { id: "kava_croissant", emoji: "🥐", label: "croissant na talíři", x: "73%", y: "30%", foto: "kava_croissant" },
      { id: "kava_cepice", emoji: "🧢", label: "čepice na stole", x: "27%", y: "72%", foto: "kava_cepice" },
      { id: "kava_dort", emoji: "🍰", label: "kousek dortu", x: "73%", y: "72%", foto: "kava_dort" },
    ],
  },
  kavana2: {
    mist: "kavana",
    objekty: [
      { id: "kamos", emoji: "🧢", label: "Ben na lavičce", x: "27%", y: "30%" },
      { id: "kamos_kava", emoji: "☕", label: "kafe na lavičce", x: "73%", y: "30%", foto: "kamos_kava" },
      { id: "kamos_croissant", emoji: "🥐", label: "svačina vedle Bena", x: "27%", y: "72%", foto: "kamos_croissant" },
      { id: "kamos_dort", emoji: "🍰", label: "dortík na půl", x: "73%", y: "72%", foto: "kamos_dort" },
    ],
  },
};

/* Vzhled „vyfocených“ fotek (prohlížeč, feed, galerie) */
const FOTKY = {
  rutina: { bg: "foto-bg-rutina", emoji: "📹", badge: "🎬 VIDEO", line: "ranní rutina · 7:00", caption: "ranní rutina jako CEO 😎" },
  micka: { bg: "foto-bg-micka", emoji: "🐱", badge: "🎬 VIDEO", line: "šéfův den", caption: "šéfův den 😹" },
  koupelna: { bg: "foto-bg-koupelna", emoji: "🚿", badge: "🎬 VIDEO", line: "pojď se mnou", caption: "pojď se mnou 🚿" },
  text: { bg: "", special: "text", caption: "textový příspěvek" },
  zrcadlo: { bg: "foto-bg-zrcadlo", emoji: "🧑🏻", line: "nový look 🔥", caption: "nový look 🔥" },
  mzlizek: { bg: "foto-bg-mzlizek", emoji: "🐶", line: "s mazlíčkem", caption: "s mazlíčkem 🐕" },
  oblicej: { bg: "foto-bg-oblicej", emoji: "🧑🏻", line: "čistá a jednoduchá 👌", caption: "bez pozadí" },
  ekran: { bg: "foto-bg-ekran", special: "ekran", caption: "stylizovaný pohled" },
  kava: { bg: "foto-bg-kava", special: "kava", emoji: "☕", caption: "kafe u okna" },
  kamos: { bg: "foto-bg-kamos", special: "kamos", emoji: "🧢", caption: "Ben na lavičce" },
  /* varianty focení v kavárně: stejný stav jako původní foto (zakl), jiný předmět a popisek */
  kava_croissant: { bg: "foto-bg-kava", special: "kava", zakl: "kava", emoji: "🥐", caption: "croissant na talíři" },
  kava_cepice: { bg: "foto-bg-kava", special: "kava", zakl: "kava", emoji: "🧢", caption: "čepice na stole" },
  kava_dort: { bg: "foto-bg-kava", special: "kava", zakl: "kava", emoji: "🍰", caption: "kousek dortu" },
  kamos_kava: { bg: "foto-bg-kamos", special: "kamos", zakl: "kamos", emoji: "☕", caption: "kafe na lavičce" },
  kamos_croissant: { bg: "foto-bg-kamos", special: "kamos", zakl: "kamos", emoji: "🥐", caption: "svačina vedle Bena" },
  kamos_dort: { bg: "foto-bg-kamos", special: "kamos", zakl: "kamos", emoji: "🍰", caption: "dortík na půl" },
};

const TEXTOVY_POST =
  "Jednou budu tvůrce. Vím to a věřím to. Dneska jsem udělal první krok. Až se to rozjede, nezapomeňte, že jste tu byli od začátku. 💪";

/* ================= STAV ================= */

const state = {
  fame: 0,
  hype: 0,
  stopy: [],          // nalezené úniky (jen počet se ukáže na konci)
  momentIdx: 0,       // další čekající moment
  current: null,      // právě probíhající moment
  avatar: "🧑🏻",
  posty: [],          // { foto, caption, cas, lajky, komentare: [], reply }
  story: null,        // { blurred, loc, varovani }
  kamosFoto: null,    // { tag, blurred }
  galerie: [],        // { foto, title }
  benChatExtra: [],   // bubliny přidané během dne
  fanClubAktivni: false,
  fanBlokovan: false,
  ended: false,
  muted: false,
  picks: [],          // [{m, v}] — rozhodnutí dne pro hru (dopady počítá hra)
  zobr: 0,            // zobrazený počet sledujících (posílá hra)
  hostPosty: [],      // příspěvky z dalších dnů (posílá hra)
  hostZpravy: [],     // zprávy z dalších dnů (posílá hra)
  vzhled: "kluk",     // vzhled Sparkyho ze hry: "kluk" | "holka"
  denCislo: 1,        // číslo dne 1–7 (pro SparkBook a SnapSpark)
};

/* profilovka Sparkyho: výchozí kreslená postava, vlastní emoji jen když ho hráč vybral (mazlíček…) */
function avatarSparkyHtml(vel) {
  const a = state.avatar;
  if (a === "🧑🏻" || a === "🧑🏻‍🎤" || !a) return window.avatarSvg({ typ: "sparky", vzhled: state.vzhled, velikost: vel });
  return a;
}

/* ================= ZVUK (Web Audio API) ================= */

let hostBaterie = 100;
function ticho() { return state.muted || hostBaterie <= 0; }

let audioCtx = null;
function ensureAudio() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function beep(freq, dur, type = "sine", gain = 0.15, when = 0) {
  const ctx = ensureAudio();
  if (!ctx || ticho()) return;
  const t0 = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  osc.connect(g).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

function soundShutter() {
  const ctx = ensureAudio();
  if (!ctx || ticho()) return;
  const len = 0.06;
  const buf = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const f = ctx.createBiquadFilter();
  f.type = "bandpass";
  f.frequency.value = 2400;
  const g = ctx.createGain();
  g.gain.value = 0.5;
  src.connect(f).connect(g).connect(ctx.destination);
  src.start();
  beep(180, 0.05, "square", 0.12, 0.05);
}

function soundDing() {
  beep(880, 0.1, "sine", 0.12);
  beep(1175, 0.16, "sine", 0.1, 0.09);
}

function soundGood() {
  beep(660, 0.12, "sine", 0.16);
  beep(990, 0.2, "sine", 0.14, 0.1);
}

function soundBad() {
  beep(220, 0.25, "sawtooth", 0.12);
  beep(160, 0.3, "sawtooth", 0.1, 0.12);
}

function soundOpen() {
  beep(520, 0.06, "triangle", 0.08);
}

/* ================= POMOCNÉ ================= */

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function setClock(cas) {
  $("#clock").textContent = cas;
}

let toastTimer = null;
function toast(html, ms = 2600, tone = "") {
  const el = $("#toast");
  el.className = "toast" + (tone ? " " + tone : "");
  el.innerHTML = html;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), ms);
}

function showScreen(id) {
  // odchod z formuláře bez odeslání: moment v DM dál čeká na volbu
  if (id !== "form" && formPending) {
    state.current = formPending.m;
    formPending = null;
  }
  $$(".screen").forEach((s) => s.classList.add("hidden"));
  $("#screen-" + id).classList.remove("hidden");
}

// na ploše vede lišta zpět do pokoje, jinde na plochu
function domuNeboPokoj() {
  const vis = (id) => !$("#screen-" + id).classList.contains("hidden");
  // na ploše, na úvodu a na závěru dne vede lišta zpět do pokoje
  if (HOST && (vis("home") || vis("start") || vis("zaver"))) toHost({ type: "zavrit" });
  else if (!vis("start")) goHome();
}

function goHome() {
  state.zpet = null;
  if (state.ended) {
    showScreen("zaver");
    return;
  }
  soundOpen();
  showScreen("home");
  hostScenaPripomen();
}

function openApp(app) {
  if ((app === "sparkbook" || app === "snapspark") && hostRezim !== "volny") {
    toast("🔒 Odemkne se po prvním dni.", 2400);
    return;
  }
  soundOpen();
  if (hostScenaObnov(app)) return;
  if (app === "sparkbook") window.SOCIALNI.renderBook(state.denCislo, state.vzhled);
  if (app === "snapspark") window.SOCIALNI.renderSnap(state.denCislo, state.vzhled);
  if (app === "kamera") {
    // běží-li fotící moment, scéna s objekty se musí obnovit (jinak by zůstal viset)
    const c = state.current;
    if (c && c.typ === "kamera") { loadScene(c.scene, c.hint); zadaniMomentu(c); $("#cam-mode").textContent = c.cas; }
    else renderCameraIdle();
  }
  if (app === "instaspark") renderFeed();
  if (app === "zpravy") renderChat();
  if (app === "den") { renderDay(); hostUkolyBadge(false); }
  if (app === "galerie") renderGallery();
  showScreen(app);
}

/* Skryté dopady: telefon NIKDY neukazuje změnu počtu sledujících, hype ani cíl.
   Ve Sparkgramu je jen celkový počet, který posílá hra (state.zobr)
   a ten se obnovuje až na začátku dalšího dne. */
function updateStatsUI() {
  $("#ig-followers").textContent = state.zobr;
}

/* ================= INSTASPARK — FEED ================= */

/* vnitřek fotky (bez rámečku) — pro prohlížeč */
function fotoInner(fotoKey) {
  const f = FOTKY[fotoKey];
  if (!f) return "";
  if (f.special === "text") {
    return '<div class="foto-text-card">' + TEXTOVY_POST + "</div>";
  }
  if (f.special === "ekran") {
    return (
      '<div class="foto-ekran-phone">' +
      '<div class="ekr-line">Ben: hej, kafe ve 14?</div>' +
      '<div class="ekr-line hl">ty: jasně, uvidíme 😄</div>' +
      '<div class="ekr-line">Ben: jo a tu fotku z kavárny?</div>' +
      '<div class="ekr-line">ty: ta jde na Sparkgram 👀</div>' +
      "</div>"
    );
  }
  if (f.special === "kava") {
    const city = 'class="foto-kava-city' + (state.story && state.story.blurred ? " blurred" : "") + '"';
    return (
      "<div " + city + ">🏢 🏬 🏦</div>" +
      '<span class="foto-kava-cup">' + (f.emoji || "☕") + "</span>" +
      (state.story && state.story.loc
        ? '<div class="foto-badge-top" style="top:10px;right:12px;left:auto">📍 Kavárna u nádraží</div>'
        : "")
    );
  }
  if (f.special === "kamos") {
    const k = state.kamosFoto || {};
    return (
      '<div class="foto-kava-city">🏢 🏬 🏦</div>' +
      '<span class="foto-kava-cup" style="left:16%">☕</span>' +
      '<span class="foto-kamos-friend' + (k.blurred ? " blurred" : "") + '">' + (f.emoji || "🧢") + "</span>" +
      (k.tag ? '<span class="foto-kamos-tag">@ben</span>' : "")
    );
  }
  return (
    (f.badge ? '<div class="foto-badge-top">' + f.badge + "</div>" : "") +
    '<span class="photo-big-emoji">' + f.emoji + "</span>" +
    (f.line ? '<div class="photo-caption-line">' + f.line + "</div>" : "")
  );
}

function renderFeed() {
  const feed = $("#ig-posts");
  feed.innerHTML = "";

  // řádek story
  const row = $("#ig-story-row");
  if (state.story) {
    row.classList.remove("hidden");
    row.innerHTML =
      '<div class="story-ring you"><div class="ring">' +
      (state.story.varovani ? "⚠️" : "☕") +
      '</div>Tvoje story</div>';
  } else {
    row.classList.add("hidden");
    row.innerHTML = "";
  }

  $("#ig-avatar").innerHTML = avatarSparkyHtml(48);

  for (const p of state.posty.concat([])) {
    const art = document.createElement("article");
    art.className = "ig-post";
    const comments = (p.komentare || [])
      .map(
        (c) =>
          '<div class="ig-comment' + (c.newy ? " new" : "") + '">' + window.avatarPodleJmena(c.user, 22, state.vzhled) +
          '<span class="ig-ctext"><b>' + c.user + "</b>" + c.text + "</span></div>"
      )
      .join("");
    const reply = p.reply
      ? '<div class="ig-comment mine">' + window.avatarSvg({ typ: "sparky", vzhled: state.vzhled, velikost: 22 }) +
        '<span class="ig-ctext"><b>@sparky</b>' + p.reply + "</span></div>"
      : "";
    art.innerHTML =
      '<div class="ig-post-head">' +
      '<span class="ig-post-avatar">' + avatarSparkyHtml(34) + "</span>" +
      '<span class="ig-post-nick">@sparky<small>ty · dnes, ' + p.cas + "</small></span>" +
      "</div>" +
      '<div class="ig-post-img ' + (FOTKY[p.foto] ? FOTKY[p.foto].bg : "") + '">' +
      (FOTKY[p.foto] && FOTKY[p.foto].special === "text"
        ? '<div class="foto-text-card" style="width:92%;font-size:12px;padding:12px">' + TEXTOVY_POST + "</div>"
        : '<span style="font-size:64px">' + (FOTKY[p.foto] ? FOTKY[p.foto].emoji : "📷") + "</span>") +
      '<span class="ig-time-badge">' + p.cas + "</span>" +
      "</div>" +
      '<div class="ig-post-body">' +
      '<div class="ig-post-likes"><span class="likes-num">' + p.lajky + "</span> lajků</div>" +
      '<div class="ig-post-caption"><b>@sparky</b>' + p.caption + "</div>" +
      '<div class="ig-comments">' + comments + reply + "</div>" +
      "</div>";
    feed.appendChild(art);
  }

  // příspěvky z dalších dnů (posílá hra): jen obrázek, popisek a komentáře
  for (const p of state.hostPosty) {
    const art = document.createElement("article");
    art.className = "ig-post";
    const comments = (p.komentare || [])
      .map((c) => '<div class="ig-comment">' + window.avatarPodleJmena(c.uzivatel, 22, state.vzhled) +
        '<span class="ig-ctext"><b>@' + c.uzivatel + "</b>" + c.text + "</span></div>")
      .join("");
    art.innerHTML =
      '<div class="ig-post-head">' +
      '<span class="ig-post-avatar">' + avatarSparkyHtml(34) + "</span>" +
      '<span class="ig-post-nick">@sparky<small>ty</small></span>' +
      "</div>" +
      '<div class="ig-post-img"><span style="font-size:64px">' + (p.emoji || "📷") + "</span></div>" +
      '<div class="ig-post-body">' +
      '<div class="ig-post-caption"><b>@sparky</b>' + p.caption + "</div>" +
      '<div class="ig-comments">' + comments + "</div>" +
      "</div>";
    feed.appendChild(art);
  }
}

/* ================= ZPRÁVY ================= */

const CHAT_BEN_BASE = [
  { sep: "dnes" },
  { who: "theirs", text: "Hej! Slyšel jsem, že ses pustil do Sparkgramu 😱", time: "7:50" },
  { who: "mine", text: "Jo, dneska! První den. Drž palce 👊", time: "7:52" },
  { who: "theirs", text: "Tááhle! Až to letí, dej vědět 🔥", time: "7:52" },
];

const CHAT_FANCLUB = [
  { sep: "dnes" },
  {
    who: "theirs",
    scam: true,
    text: "🎉 GRATULUJEME! Jsi v TOP 3 nováčků měsíce. Aby ses mohl(a) podívat, jak tě lidi sledují, vyplň si jméno na odkazu: ",
    link: "bit.ly/fanwin-odmena",
    time: "17:58",
  },
];

const CHAT_EXTRA = {
  zeptat: [
    { who: "mine", text: "Hele, můžu dát tu fotku z kavárny? Jsi na ní 😅", time: "14:05" },
    { who: "theirs", text: "Jasně, klidně! 🤙", time: "14:05" },
  ],
  forward: [
    { who: "mine", text: "koukni, prý tuhle odměnu: bit.ly/fanwin-odmena", time: "18:01" },
    { who: "theirs", text: "„Klikl jsem… Co to bylo?! 🚨 Převzali mi účet a rozesílali spam.“", time: "18:02" },
  ],
};

function renderChat(activeChat) {
  if (activeChat === "fanclub" && (state.fanBlokovan || !state.fanClubAktivni)) activeChat = "ben";
  // pokud právě řešíme DM, výchozí konverzace je ta s podvodníkem
  if (!activeChat && state.current && state.current.typ === "dm") activeChat = "fanclub";
  const tabs = $("#chat-tabs");
  tabs.innerHTML = "";
  const chats = [
    { id: "ben", label: "Ben", jmeno: "Ben" },
  ];
  if (state.fanClubAktivni && !state.fanBlokovan) {
    chats.push({ id: "fanclub", label: "FanClub_Official ⚠️", jmeno: "FanClub_Official", newy: !state.ended && hostRezim !== "volny" });
  }
  const hostOdesilatele = [];
  for (const z of state.hostZpravy) {
    if (z.od !== "Ben" && hostOdesilatele.indexOf(z.od) < 0) hostOdesilatele.push(z.od);
  }
  for (const od of Object.keys(scenaChaty)) {
    if (od !== "Ben" && hostOdesilatele.indexOf(od) < 0) hostOdesilatele.push(od);
  }
  for (const od of hostOdesilatele) chats.push({ id: "host:" + od, label: od, jmeno: od });
  for (const c of chats) {
    const b = document.createElement("button");
    b.className = "chat-tab" + (c.id === (activeChat || "ben") ? " active" : "");
    b.innerHTML = window.avatarPodleJmena(c.jmeno, 24, state.vzhled) + c.label + (c.newy ? ' <span class="dot">●</span>' : "");
    b.addEventListener("click", () => renderChat(c.id));
    tabs.appendChild(b);
  }

  const log = $("#chat-log");
  log.innerHTML = "";
  const isFan = activeChat === "fanclub";
  const isHost = !!activeChat && activeChat.indexOf("host:") === 0;
  const hostOd = isHost ? activeChat.slice(5) : null;
  $("#chat-title").textContent = isFan ? "FanClub_Official" : isHost ? hostOd : "Zprávy · Ben";

  const kontaktJm = isFan ? "FanClub_Official" : isHost ? hostOd : "Ben";
  const kontaktPod = isFan ? "neověřený účet" : window.avatarTypZJmena(kontaktJm) === "mama" || window.avatarTypZJmena(kontaktJm) === "tata" ? "rodina"
    : /^@|o\.s\.|Upozornění|troll/.test(kontaktJm) ? "kontakt" : "kámoš";
  const kont = document.createElement("div");
  kont.className = "chat-kontakt";
  kont.innerHTML = window.avatarPodleJmena(kontaktJm, 40, state.vzhled) + "<div><b>" + kontaktJm + "</b><small>" + kontaktPod + "</small></div>";
  log.appendChild(kont);

  const hostMsgs = (od) => [{ sep: "dnes" }].concat(
    state.hostZpravy.filter((z) => z.od === od).map((z) => ({ who: "theirs", text: z.text, time: "" })),
    scenaChaty[od] || []
  );
  const msgs = isFan
    ? CHAT_FANCLUB
    : isHost
      ? hostMsgs(hostOd)
      : CHAT_BEN_BASE.concat(state.benChatExtra).concat(scenaChaty.Ben || []).concat(
          state.hostZpravy.filter((z) => z.od === "Ben").map((z) => ({ who: "theirs", text: z.text, time: "" }))
        );
  for (const m of msgs) {
    if (m.sep) {
      const d = document.createElement("div");
      d.className = "day-sep";
      d.textContent = m.sep;
      log.appendChild(d);
      continue;
    }
    const b = document.createElement("div");
    b.className = "bubble " + m.who + (m.scam ? " scam" : "");
    b.innerHTML =
      m.text +
      (m.link ? ' <span class="link">' + m.link + "</span>" : "") +
      '<span class="bubble-meta">' + (isFan ? "neověřený účet" : m.time) + "</span>";
    log.appendChild(b);
  }
  if (isFan) {
    const bl = document.createElement("button");
    bl.type = "button";
    bl.className = "chat-block";
    bl.textContent = "🚫 Zablokovat odesílatele";
    bl.addEventListener("click", blokujFan);
    log.appendChild(bl);
  }
  const sc = log.parentElement;
  sc.scrollTop = sc.scrollHeight;
}

// zablokovaný odesílatel zmizí ze zpráv, odkaz už nejde otevřít ani vrátit
function blokujFan() {
  if (state.fanBlokovan) return;
  if (state.current && state.current.typ === "dm") {
    const m = state.current;
    resolveMoment(m, m.volby.find((v) => v.blokuj));
    return;
  }
  state.fanBlokovan = true;
  toHost({ type: "fan-blok" });
  toast("🚫 Odesílatel zablokován. Odkaz je neaktivní.", 2600);
  renderChat("ben");
}

function appendChatBubbles(kind) {
  state.benChatExtra = state.benChatExtra.concat(CHAT_EXTRA[kind] || []);
}

/* ================= FOTOAPARÁT ================= */

let currentScene = null;

/* zadání nad fotoaparátem: co je dnešní úkol, co dělat a proč */
function ukazZadani(z) {
  const box = $("#cam-zadani");
  if (!z) { box.classList.add("hidden"); box.innerHTML = ""; return; }
  box.innerHTML =
    '<button type="button" class="cz-hlava"><span class="cz-stitek">ZADÁNÍ</span><span class="cz-ukol"></span><span class="cz-sip">▾</span></button>' +
    '<div class="cz-telo"><p><b>Co děláš:</b> <span class="cz-co"></span></p><p><b>Proč:</b> <span class="cz-proc"></span></p></div>';
  box.querySelector(".cz-ukol").textContent = z.ukol || "";
  box.querySelector(".cz-co").textContent = z.co || "";
  box.querySelector(".cz-proc").textContent = z.proc || "";
  box.classList.remove("sbaleno", "hidden");
  box.querySelector(".cz-hlava").addEventListener("click", () => {
    box.classList.toggle("sbaleno");
    box.querySelector(".cz-sip").textContent = box.classList.contains("sbaleno") ? "▸" : "▾";
  });
}

function zadaniMomentu(m) {
  ukazZadani({ ukol: m.title, co: m.hint, proc: m.banner && m.banner.text });
}

function renderCameraIdle() {
  ukazZadani(null);
  // kamera mimo moment: dekorace poslední scény bez objektů
  const scene = $("#scene");
  scene.querySelectorAll(".scene-obj, .scene-decor").forEach((n) => n.remove());
  setSceneMist(currentScene || "loznice1");
  const s = SCENY[currentScene || "loznice1"];
  addDecor(s);
  $("#cam-mode").textContent = "";
  $("#scene-hint").textContent = "Fotoaparát čeká. Až přijde úkol s focením, objeví se tu předměty.";
  $("#scene-choices").classList.add("hidden");
}

function setSceneMist(key) {
  const wall = $(".scene-wall");
  const desk = $(".scene-desk");
  wall.classList.toggle("kavana", SCENY[key] && SCENY[key].mist === "kavana");
  desk.classList.toggle("kavana", SCENY[key] && SCENY[key].mist === "kavana");
}

function addDecor(s) {
  const scene = $("#scene");
  for (const d of (s.decor || [])) {
    const el = document.createElement("div");
    el.className = "scene-decor";
    el.style.left = d.x;
    el.style.top = d.y;
    if (d.size) el.style.fontSize = d.size + "px";
    el.textContent = d.emoji;
    scene.appendChild(el);
  }
}

function loadScene(key, hint) {
  const scene = $("#scene");
  scene.querySelectorAll(".scene-obj, .scene-decor").forEach((n) => n.remove());
  currentScene = key;
  setSceneMist(key);
  const s = SCENY[key];
  addDecor(s);
  for (const o of s.objekty) {
    const el = document.createElement("button");
    el.type = "button";
    el.setAttribute("aria-label", "Vyfotit: " + o.label);
    el.className = "scene-obj";
    el.style.left = o.x;
    el.style.top = o.y;
    el.dataset.obj = o.id;
    el.innerHTML =
      '<span class="scene-obj-emoji">' + o.emoji + "</span>" +
      '<span class="scene-obj-label">' + o.label + "</span>";
    el.addEventListener("click", () => onSceneObject(o.id));
    scene.appendChild(el);
  }
  $("#scene-hint").textContent = hint || "";
  $("#scene-choices").classList.add("hidden");
}

function sceneChoiceFor(id) {
  const m = state.current;
  if (!m) return null;
  if (m.volby) return m.volby.find((v) => v.id === id) || null;
  return null;
}

function onSceneObject(id) {
  const m = state.current;
  if (!m || m.typ !== "kamera") return;
  // scény s volbami PO fotce (m4, m5): fotí se co koliv, fotka je stejná
  // scény, kde objekt = volba (m1, m2): fotí se jen objekty z volby
  const volba = m.volby ? m.volby.find((v) => v.id === id) || null : null;
  if (m.volby && !volba) return;
  const objEl = $('#scene .scene-obj[data-obj="' + id + '"]');
  if (objEl) {
    objEl.classList.remove("shot");
    void objEl.offsetWidth;
    objEl.classList.add("shot");
  }
  soundShutter();
  const flash = $("#flash");
  flash.classList.remove("go");
  void flash.offsetWidth;
  flash.classList.add("go");

  // m4, m5: vyfocený předmět může mít vlastní záznam v FOTKY (obj.foto), stav se řídí m.foto
  const obj = (SCENY[m.scene].objekty.find((o) => o.id === id)) || null;
  const foto = (obj && obj.foto) || m.foto || (volba && volba.post);
  // ulož do galerie
  const title = obj ? obj.label : (volba ? volba.text.replace(/^[^\s]+\s/, "") : "");
  if (!state.galerie.some((g) => g.foto === foto)) {
    state.galerie.push({ foto: foto, title: title || FOTKY[foto].caption });
  }
  $("#cam-mode").textContent = "fotka ✦";

  setTimeout(() => {
    openPhotoViewer(foto, m, volba);
  }, 240);
}

/* ================= PROHLÍŽEČ FOTKY ================= */

function viewerCaption(foto) {
  const f = FOTKY[foto];
  if (!f) return "";
  if (f.special === "text") return "„" + TEXTOVY_POST.slice(0, 60) + "…“";
  return f.caption;
}

function openPhotoViewer(foto, moment, volba) {
  const frameWrap = $("#photo-frame");
  frameWrap.className = "photo-frame " + (FOTKY[foto] ? FOTKY[foto].bg : "");
  frameWrap.innerHTML = fotoInner(foto);
  $("#photo-caption").textContent = viewerCaption(foto);

  const actions = $("#photo-actions");
  actions.innerHTML = "";
  if (moment && moment.typ === "kamera" && moment.volbyPoFotce) {
    // volby přímo nad fotkou (m4, m5)
    for (const v of moment.volbyPoFotce) {
      const b = document.createElement("button");
      b.className = "btn-primary btn-wide" + "";
      b.style.fontSize = "13px";
      b.style.padding = "10px 12px";
      b.textContent = v.text;
      b.addEventListener("click", () => {
        closePhotoViewer();
        resolveMoment(moment, v);
      });
      actions.appendChild(b);
    }
    actions.style.flexDirection = "column";
    actions.style.alignItems = "stretch";
  } else if (moment && volba && volba.post) {
    const b = document.createElement("button");
    b.className = "btn-primary";
    b.textContent = moment.id === "m2" ? "✔️ Uplatnit jako profilovku" : "📤 Zveřejnit na Sparkgramu";
    b.addEventListener("click", () => {
      closePhotoViewer();
      resolveMoment(moment, volba);
    });
    actions.appendChild(b);
  }
  const close = document.createElement("button");
  close.className = "btn-primary";
  close.style.background = "var(--card-2)";
  close.style.boxShadow = "none";
  close.textContent = "Zavřít";
  close.addEventListener("click", closePhotoViewer);
  actions.appendChild(close);

  $("#photo-viewer").classList.remove("hidden");
}

function closePhotoViewer() {
  $("#photo-viewer").classList.add("hidden");
}

/* ================= GALERIE ================= */

function renderGallery() {
  const grid = $("#gallery-grid");
  grid.innerHTML = "";
  for (const ph of state.galerie) {
    const f = FOTKY[ph.foto];
    const d = document.createElement("div");
    d.className = "gal-photo";
    d.innerHTML =
      '<span class="gal-emoji">' + (f && f.emoji ? f.emoji : "📷") + "</span>" +
      '<span class="gal-title">' + ph.title + "</span>";
    d.addEventListener("click", () => openPhotoViewer(ph.foto, null, null));
    grid.appendChild(d);
  }
  $("#gallery-empty").classList.toggle("hidden", state.galerie.length > 0);
  $("#gal-count").textContent = state.galerie.length ? state.galerie.length + " fotek" : "";
}

/* ================= DEN (timeline) ================= */

const KAL_CIL = { kamera: "instaspark", komentar: "instaspark", followback: "instaspark", dm: "zpravy" };

function otevriZKalendare(app, postIdx) {
  openApp(app);
  state.zpet = "den";
  if (app === "instaspark" && postIdx != null) {
    const post = $$("#ig-posts .ig-post")[postIdx];
    if (post) {
      post.scrollIntoView({ block: "center" });
      post.classList.remove("zvyrazni");
      void post.offsetWidth;
      post.classList.add("zvyrazni");
    }
  }
}

function radekKalendare(cas, emoji, titul, jdeKam, hotovo, aktivni) {
  const li = document.createElement("li");
  li.className = "moment" + (hotovo ? " done" : "") + (aktivni ? " active" : "");
  li.tabIndex = 0;
  li.setAttribute("role", "button");
  li.innerHTML =
    '<span class="m-time">' + cas + "</span>" +
    '<span class="m-emoji">' + emoji + "</span>" +
    '<span class="m-title">' + titul + "</span>" +
    '<span class="m-state">' + (jdeKam ? '<span class="m-go">›</span>' : hotovo ? "✓" : aktivni ? "●" : "⏳") + "</span>";
  const klik = () => {
    if (jdeKam) jdeKam();
    else toast(aktivni ? "Tahle událost právě probíhá." : "Tahle událost teprve přijde.", 1800);
  };
  li.addEventListener("click", klik);
  li.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); klik(); }
  });
  return li;
}

function renderDay() {
  const list = $("#moment-list");
  list.innerHTML = "";
  const volny = hostRezim === "volny";
  $("#den-title").textContent = "Kalendář";
  hostPlanRadky(list); // dny 2–7: dnešní úkoly od hry
  const h1 = document.createElement("li");
  h1.className = "den-nadpis";
  h1.textContent = "Den 1";
  list.appendChild(h1);
  DAY1.momenty.forEach((m, i) => {
    const hotovo = volny || i < state.momentIdx || state.ended;
    const aktivni = !volny && state.current && state.current.id === m.id;
    const cekajici = !volny && !state.ended && !state.current && i === state.momentIdx &&
      !$("#notif-banner").classList.contains("hidden");
    const cil = KAL_CIL[m.typ] || "galerie";
    let jdeKam = null;
    if (hotovo) jdeKam = () => otevriZKalendare(m.id === "m5" ? "galerie" : cil);
    else if (aktivni) jdeKam = () => otevriZKalendare(cil);
    else if (cekajici) jdeKam = () => { $("#notif-banner").classList.add("hidden"); activateMoment(i); };
    list.appendChild(radekKalendare(m.cas, m.emoji, m.title, jdeKam, hotovo, aktivni || cekajici));
  });
  // další dny: příspěvky z pokoje (posílá hra)
  const dny = {};
  state.hostPosty.forEach((p, k) => {
    const d = p.den || 2;
    (dny[d] = dny[d] || []).push({ p, idx: state.posty.length + k });
  });
  Object.keys(dny).map(Number).sort((a, b) => a - b).forEach((d) => {
    const h = document.createElement("li");
    h.className = "den-nadpis";
    h.textContent = "Den " + d;
    list.appendChild(h);
    dny[d].forEach(({ p, idx }) => {
      list.appendChild(radekKalendare("📌", p.emoji || "📷", p.caption || "Příspěvek",
        () => otevriZKalendare("instaspark", idx), true, false));
    });
  });
}

/* ================= TUTORIAL ================= */

const TUTORIAL = [
  { ikona: "📱", nadpis: "Tvůj telefon", text: "Tady žiješ online. Na ploše jsou aplikace, domů se vrátíš lištou dole." },
  { ikona: "🔔", nadpis: "Notifikace", text: "Nahoře vyskočí oznámení. Klepni na ně a dozvíš se, co se děje." },
  { ikona: "📷", nadpis: "Fotoaparát a Sparkgram", text: "Vyfoť, co chceš postnout. Příspěvky a komentáře pak najdeš ve Sparkgramu." },
  { ikona: "📅", nadpis: "Kalendář a pokoj", text: "V Kalendáři najdeš dnešní úkoly. Klepnutím se otevře místo, kde ho splníš. Tlačítko Pokoj tě vrátí do místnosti." }
];
let tutKrok = 0;
let tutPrvni = false;

// jemná nabídka dole na ploše: žádné vyskakovací okno hned po otevření
function nabidniTutorial() {
  if (!HOST_TUTORIAL || !$("#screen-home") || $("#screen-home").classList.contains("hidden")) return;
  $("#tut-nabidka").classList.remove("hidden");
}
function skryjNabidku(hotovo) {
  $("#tut-nabidka").classList.add("hidden");
  if (hotovo) { HOST_TUTORIAL = false; toHost({ type: "tutorial-hotovo" }); }
}

function otevriTutorial(prvni) {
  skryjNabidku(false);
  tutKrok = 0;
  tutPrvni = prvni;
  vykresliTutorial();
  $("#tutorial").classList.remove("hidden");
}
function vykresliTutorial() {
  const k = TUTORIAL[tutKrok];
  $("#tut-ikona").textContent = k.ikona;
  $("#tut-nadpis").textContent = k.nadpis;
  $("#tut-text").textContent = k.text;
  $("#tut-dalsi").textContent = tutKrok === TUTORIAL.length - 1 ? "Rozumím" : "Dál";
  $("#tut-tecky").innerHTML = TUTORIAL.map((_, i) => '<i class="' + (i === tutKrok ? "on" : "") + '"></i>').join("");
}
function tutorialDal() {
  if (tutKrok >= TUTORIAL.length - 1) { zavriTutorial(false); return; }
  tutKrok++;
  vykresliTutorial();
}
function zavriTutorial() {
  $("#tutorial").classList.add("hidden");
  if (tutPrvni) toHost({ type: "tutorial-hotovo" });
  tutPrvni = false;
}

/* ================= ZVUK A BATERIE (stav drží hra) ================= */

function nastavZvuk(zap) {
  state.muted = !zap;
  $("#btn-mute").textContent = zap ? "🔊" : "🔇";
}
function ukazBateriu(v) {
  hostBaterie = v;
  const b = $("#batt");
  b.textContent = (v <= 0 ? "🪫 " : "🔋 ") + Math.round(v) + " %";
  b.classList.toggle("nizka", v <= 20 && v > 5);
  b.classList.toggle("kriticka", v <= 5);
  b.title = v <= 0 ? "Vybito: zvuky a hudba jsou vypnuté. V pokoji se telefon nabíjí." : "Baterie";
}

/* ================= ENGINE DNE ================= */

function startDay() {
  state.fame = DAY1.startFame;
  state.hype = DAY1.startHype;
  state.picks = [];
  state.zobr = 0;
  state.stopy = [];
  state.momentIdx = 0;
  state.current = null;
  state.avatar = "🧑🏻";
  state.posty = [];
  state.story = null;
  state.kamosFoto = null;
  state.galerie = [];
  state.benChatExtra = [];
  state.fanClubAktivni = false;
  state.ended = false;
  currentScene = null;
  updateStatsUI();
  renderDay();
  renderFeed();
  renderGallery();
}

function beginDay() {
  ensureAudio();
  soundOpen();
  showScreen("home");
  if (HOST_TUTORIAL) setTimeout(nabidniTutorial, 1400);
  setClock(DAY1.casStart);
  setTimeout(() => showBanner(0), 900);
}

function showBanner(i) {
  if (i >= DAY1.momenty.length || state.ended) return;
  const m = DAY1.momenty[i];
  setClock(m.cas);
  toHost({
    type: "ukol", cas: m.cas, nazev: m.title, text: m.banner.text, co: m.hint || m.uvod || m.title,
    kde: m.typ === "kamera" ? "📷 Fotoaparát" : m.typ === "dm" ? "💬 Zprávy" : "📸 Sparkgram"
  });
  $("#notif-icon").textContent = m.banner.icon;
  $("#notif-text").textContent = m.banner.text;
  const banner = $("#notif-banner");
  banner.classList.remove("hidden");
  soundDing();
  banner.onclick = () => {
    banner.classList.add("hidden");
    banner.onclick = null;
    activateMoment(i);
  };
  banner.onkeydown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      banner.onclick();
    }
  };
}

function activateMoment(i) {
  const m = DAY1.momenty[i];
  state.current = m;
  renderDay();

  if (m.typ === "kamera") {
    $("#cam-mode").textContent = m.cas;
    loadScene(m.scene, m.hint);
    zadaniMomentu(m);
    showScreen("kamera");
  } else if (m.typ === "komentar") {
    // fanouškov komentář se objeví v momentě, kdy se moment aktivuje
    const post = state.posty[0];
    if (post) post.komentare.push({ user: "@fanda_fan", text: "tohle jsi ty? to je skvělé, držím palce! 🔥", newy: true });
    renderFeed();
    showCtxPanel(m);
    showScreen("instaspark");
  } else if (m.typ === "followback") {
    renderFeed();
    showFollowPanel(m);
    showScreen("instaspark");
  } else if (m.typ === "dm") {
    state.fanClubAktivni = true;
    renderChat("fanclub");
    showChatChoices(m);
    showScreen("zpravy");
  }
}

function showCtxPanel(m) {
  const panels = $("#ig-panels");
  panels.innerHTML = "";
  const p = document.createElement("div");
  p.className = "ctx-panel";
  p.innerHTML = "<h4>" + m.emoji + " " + m.title + "</h4><p>" + m.uvod + "</p>";
  const list = document.createElement("div");
  list.className = "choice-list";
  for (const v of m.volby) {
    const b = document.createElement("button");
    b.className = "choice-btn" + "";
    b.textContent = v.text;
    b.addEventListener("click", () => resolveMoment(m, v));
    list.appendChild(b);
  }
  p.appendChild(list);
  panels.appendChild(p);
}

function showFollowPanel(m) {
  const panels = $("#ig-panels");
  panels.innerHTML = "";
  const p = document.createElement("div");
  p.className = "ctx-panel";
  p.innerHTML =
    "<h4>🔄 Sledující pro tebe</h4>" +
    "<p>" + m.uvod + "</p>" +
    '<div class="sugg-list">' +
    '<div class="sugg-row"><span class="sugg-av">🙂</span>@user_8f3k<span class="sugg-more">nový</span></div>' +
    '<div class="sugg-row"><span class="sugg-av">🎧</span>@creator_xx<span class="sugg-more">nový</span></div>' +
    '<div class="sugg-row"><span class="sugg-av">🕺</span>@tancik_99<span class="sugg-more">nový</span></div>' +
    '<div class="sugg-row"><span class="sugg-av">🎮</span>@hram_2013<span class="sugg-more">nový</span></div>' +
    '<div class="sugg-row"><span class="sugg-av">🌱</span>@novy_uzivatel<span class="sugg-more">nový</span></div>' +
    '</div>' +
    '<div class="ad-box">🛒 <b>SLEDOVACÍ OD 99 KČ!</b> 500 ks za 1 klik. ★★★★★ (4,9 · 2 komentáře)</div>';
  const list = document.createElement("div");
  list.className = "choice-list";
  for (const v of m.volby) {
    const b = document.createElement("button");
    b.className = "choice-btn" + "";
    b.textContent = v.text;
    b.addEventListener("click", () => resolveMoment(m, v));
    list.appendChild(b);
  }
  p.appendChild(list);
  panels.appendChild(p);
}

function showChatChoices(m) {
  const act = $("#chat-actions");
  act.classList.remove("hidden");
  act.innerHTML = "";
  const p = document.createElement("div");
  p.className = "ctx-panel";
  p.innerHTML = "<p>" + m.uvod + "</p>";
  const list = document.createElement("div");
  list.className = "choice-list";
  for (const v of m.volby) {
    const b = document.createElement("button");
    b.className = "choice-btn" + "";
    b.textContent = v.text;
    b.addEventListener("click", () => resolveMoment(m, v));
    list.appendChild(b);
  }
  p.appendChild(list);
  act.appendChild(p);
}

/* vstupní bod rozhodnutí; scam-formulář vyřeší až po odeslání */
function resolveMoment(m, v) {
  if (state.ended) return;
  if (v.blokuj) {
    state.fanBlokovan = true;
    $("#chat-actions").classList.add("hidden");
  }
  if (v.form) {
    state.current = null;
    openForm(m, v);
    return;
  }
  finishMoment(m, v);
}

/* vyřešení momentu: statistiky + vizuál + toast + další moment */
function finishMoment(m, v) {
  if (state.ended) return;

  // statistiky
  state.fame = Math.max(0, state.fame + v.fame);
  state.hype = Math.max(0, state.hype + v.hype);
  if (v.stopa > 0) state.stopy.push(m.title);
  state.picks.push({ m: m.id, v: v.id });

  // vizuální dopady
  applyVisuals(m, v);

  // volby s krátkou domluvou v chatu (m5 „zeptat“, m7 „poslat kámošovi“)
  if (v.chat) {
    appendChatBubbles(v.chat);
    renderChat("ben");
  }

  updateStatsUI();
  renderDay();

  // zvuk + zpětná vazba: pro všechny volby stejný neutrální zvuk, text bez čísel
  // a bez části, která popisuje dopad (za pomlčkou)
  soundDing();
  toast(
    '<span class="toast-title">' + m.emoji + " " + m.title + "</span>" +
      String(v.feedback).split(" — ")[0],
    3000,
    ""
  );

  state.current = null;
  state.momentIdx++;

  if (state.momentIdx >= DAY1.momenty.length) {
    setTimeout(endDay, 2600);
  } else {
    setTimeout(() => showBanner(state.momentIdx), 1900);
  }
}

function applyVisuals(m, v) {
  if (m.id === "m1") {
    state.posty.push({
      foto: v.post,
      caption: FOTKY[v.post].caption,
      cas: m.cas,
      lajky: 0,
      komentare: [],
      reply: null,
    });
    renderFeed();
    animateLikes(state.posty[0]);
  } else if (m.id === "m2") {
    state.avatar = v.avatar;
    renderFeed();
    const av = $("#ig-avatar");
    av.classList.remove("changed");
    void av.offsetWidth;
    av.classList.add("changed");
  } else if (m.id === "m3") {
    const post = state.posty[0];
    if (post) {
      post.komentare.forEach((c) => (c.newy = false));
      post.reply = v.reply;
    }
    $("#ig-panels").innerHTML = "";
    renderFeed();
  } else if (m.id === "m4") {
    state.story = v.story || null;
    if (v.story) {
      // story "projede" feedem — vizuálně se ukáže v renderFeed
      renderFeed();
    }
  } else if (m.id === "m5") {
    state.kamosFoto = v.foto || {};
    renderGallery();
  } else if (m.id === "m6") {
    $("#ig-panels").innerHTML = "";
  } else if (m.id === "m7") {
    $("#chat-actions").classList.add("hidden");
    if (v.blokuj) renderChat("ben");
    if (v.story) {
      state.story = v.story; // varování nahradí kávu
      renderFeed();
    }
  }
}

function animateLikes(post) {
  const target = 20 + Math.floor(Math.random() * 15);
  post.lajky = target;
  const el = document.querySelector("#ig-posts .likes-num");
  if (!el) return;
  let cur = 0;
  const iv = setInterval(() => {
    cur += Math.max(1, Math.ceil((target - cur) / 5));
    if (cur >= target) {
      cur = target;
      clearInterval(iv);
    }
    el.textContent = cur;
  }, 90);
}

/* ================= FALŠEŠNÝ FORMULÁŘ (scam) ================= */

let formPending = null; // { m, v } — moment se vyřeší až po odeslání formuláře

function openForm(m, v) {
  formPending = { m: m, v: v };
  showScreen("form");
  $("#form-box").classList.remove("hidden");
  $("#form-result").classList.add("hidden");
}

function submitForm() {
  if (!formPending) return;
  const jmeno = $("#form-jmeno").value || "…";
  const vek = $("#form-vek").value || "…";
  const mesto = $("#form-mesto").value || "…";
  $("#form-box").classList.add("hidden");
  $("#form-result").classList.remove("hidden");
  $("#form-result-text").textContent =
    "Jméno „" + jmeno + "\", věk " + vek + " a město „" + mesto +
    "“ právě odešly neznámým lidem. Žádná výhra nepřijde. 🚨";
  soundBad();
  const p = formPending;
  formPending = null;
  setTimeout(() => finishMoment(p.m, p.v), 600);
}

function closeFormToChat() {
  // zpět bez odeslání: vrátil jsi se, ale volby v DM pořád čekají
  showScreen("zpravy");
  renderChat("fanclub");
}

/* ================= KONEC DNE ================= */

function endDay() {
  if (state.ended) return;
  state.ended = true;
  setClock(DAY1.casZaver);
  $("#zaver-icon").textContent = "🌙";
  $("#zaver-title").textContent = "První den máš za sebou.";
  showScreen("zaver");
  soundDing();
  // hra spočítá dopady z rozhodnutí; telefon posílá jen volby a obsah galerie/feedu
  toHost({
    type: "den1-hotovo",
    picks: state.picks,
    snapshot: {
      galerie: state.galerie, posty: state.posty, avatar: state.avatar,
      story: state.story, kamosFoto: state.kamosFoto,
      benChatExtra: state.benChatExtra, fanClubAktivni: state.fanClubAktivni,
      fanBlokovan: state.fanBlokovan,
    },
  });
}

/* ================= ZÁKLADNÍ POHYBY ================= */

function bind() {
  $("#btn-start").addEventListener("click", beginDay);

  $$(".app[data-app]").forEach((btn) =>
    btn.addEventListener("click", () => openApp(btn.dataset.app))
  );
  $$(".back-btn[data-app]").forEach((btn) =>
    btn.addEventListener("click", () => {
      if (state.zpet === "den") { state.zpet = null; openApp("den"); }
      else goHome();
    })
  );
  // spodní lišta jako na iPhonu: tažení nahoru nebo klepnutí = domů,
  // na ploše = zpět do pokoje
  const homeBar = $("#home-indicator");
  let tahStart = null, tahDy = 0;
  const phone = $("#phone");
  function tahKonec() {
    homeBar.classList.remove("tah");
    phone.style.transition = "transform .22s ease";
    phone.style.transform = "";
    setTimeout(() => { phone.style.transition = ""; }, 260);
  }
  homeBar.addEventListener("pointerdown", (e) => {
    tahStart = e.clientY; tahDy = 0;
    try { homeBar.setPointerCapture(e.pointerId); } catch (x) { /* nevadí */ }
    homeBar.classList.add("tah");
    phone.style.transition = "none";
  });
  homeBar.addEventListener("pointermove", (e) => {
    if (tahStart == null) return;
    tahDy = Math.min(0, e.clientY - tahStart);
    phone.style.transform = "translateY(" + Math.round(tahDy * 0.5) + "px)";
  });
  homeBar.addEventListener("pointerup", () => {
    if (tahStart == null) return;
    const akce = tahDy < -36 || Math.abs(tahDy) < 6;
    tahStart = null;
    tahKonec();
    if (akce) domuNeboPokoj();
  });
  homeBar.addEventListener("pointercancel", () => { tahStart = null; tahKonec(); });
  homeBar.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") domuNeboPokoj();
  });
  $("#btn-pokoj-dole").addEventListener("click", () => toHost({ type: "zavrit" }));

  $("#btn-mute").addEventListener("click", () => {
    nastavZvuk(state.muted); // přepnout
    toHost({ type: "zvuk", zap: !state.muted });
  });
  $("#btn-pomoc").addEventListener("click", () => otevriTutorial(false));
  $("#tut-ano").addEventListener("click", () => { skryjNabidku(false); otevriTutorial(true); });
  $("#tut-ne").addEventListener("click", () => skryjNabidku(true));
  $("#tut-dalsi").addEventListener("click", tutorialDal);
  $("#tut-preskocit").addEventListener("click", () => zavriTutorial(true));

  $("#btn-restart").addEventListener("click", () => {
    if (HOST) toHost({ type: "zavrit" });
    else location.reload();
  });
  $("#btn-pokoj").addEventListener("click", () => toHost({ type: "zavrit" }));
  $$(".app[data-host]").forEach((btn) =>
    btn.addEventListener("click", () => toHost({ type: "otevriApp", app: btn.dataset.host }))
  );

  // formulář
  $("#form-submit").addEventListener("click", () => submitForm());
  $("#form-back").addEventListener("click", closeFormToChat);

  // prohlížeč fotky
  $("#photo-viewer").addEventListener("click", (e) => {
    if (e.target.id === "photo-viewer") closePhotoViewer();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePhotoViewer();
  });
}

/* ================= START ================= */

/* ================= SPOJENÍ SE HROU (iframe v pokoji) ================= */

const HOST = window.parent !== window;
if (HOST) document.body.classList.add("host");

function toHost(msg) {
  if (HOST) window.parent.postMessage(Object.assign({ spark: 1 }, msg), "*");
}

let hostRezim = null; // "den1" | "volny"
let HOST_TUTORIAL = false;

function aplikujHostRezim(d) {
  if (d.zvuk !== undefined) nastavZvuk(d.zvuk);
  if (d.baterie !== undefined) ukazBateriu(d.baterie);
  document.body.classList.toggle("motiv-neon", !!d.motivNeon);
  state.zobr = d.sledujici || 0;
  state.hostPosty = (d.posty || []).map((p) => p);
  state.hostZpravy = d.zpravy || [];
  if (d.cas) setClock(d.cas);
  const volny = d.mode === "volny";
  state.vzhled = d.vzhled === "holka" ? "holka" : "kluk";
  state.denCislo = Math.max(1, Math.min(7, parseInt(d.denCislo, 10) || 1));
  $$(".social-app").forEach((e) => e.classList.toggle("zamceno", !volny));
  // po dni 1: žádný průvodce notifikacemi; domů se vrací kdykoli
  if (volny && hostRezim !== "volny") {
    const sn = d.snapshot;
    if (sn) {
      state.galerie = sn.galerie || [];
      state.posty = sn.posty || [];
      state.avatar = sn.avatar || state.avatar;
      state.story = sn.story || null;
      state.kamosFoto = sn.kamosFoto || null;
      state.benChatExtra = sn.benChatExtra || [];
      state.fanClubAktivni = !!sn.fanClubAktivni;
      state.fanBlokovan = !!sn.fanBlokovan;
    }
    state.ended = false;
    state.current = null;
    renderGallery();
    showScreen("home");
  }
  hostRezim = d.mode;
  state.denPlan = d.denPlan || null;
  hostScenaNastav(d.scena || null);
  if (!$("#screen-den").classList.contains("hidden")) renderDay();
  $$(".app[data-app='kamera']").forEach((e) => e.classList.remove("hidden")); // foťák je v telefonu vždy
  $$(".app.host-app").forEach((e) => e.classList.toggle("hidden", false));
  $("#btn-pokoj").classList.remove("hidden");
  $("#btn-pokoj-dole").classList.remove("hidden");
  $("#den-app-name").textContent = "Kalendář";
  $("#ig-handle").textContent = volny ? "sedm dní na síti" : "první den na síti";
  $("#home-hint").textContent = volny
    ? "Aplikace, zprávy a fotky. Do pokoje se vrátíš tlačítkem nahoře."
    : "Otevři aplikaci. Oznámení tě upozorní na další události.";
  renderFeed();
  updateStatsUI();
  const vid = (id) => !$("#screen-" + id).classList.contains("hidden");
  if (vid("sparkbook")) window.SOCIALNI.renderBook(state.denCislo, state.vzhled);
  if (vid("snapspark")) window.SOCIALNI.renderSnap(state.denCislo, state.vzhled);
}

window.addEventListener("message", (e) => {
  const d = e.data;
  if (!d || !d.spark) return;
  if (d.type === "sync") {
    const prvni = !hostRezim;
    HOST_TUTORIAL = !!d.tutorial;
    aplikujHostRezim(d);
    // ve volném režimu (načtená hra) se tutorial ukáže hned při prvním otevření
    if (prvni && d.mode === "volny" && d.tutorial) setTimeout(nabidniTutorial, 1400);
  } else if (d.type === "scena-vysledek") hostVysledek(d);
  else if (d.type === "baterie") ukazBateriu(d.value);
  else if (d.type === "tutorial-otevri") otevriTutorial(false);
  else if (d.type === "zvuk") nastavZvuk(!!d.zap);
  else if (d.type === "motiv") document.body.classList.toggle("motiv-neon", !!d.zap);
});

bind();
startDay();
$("#start-uvod").textContent = DAY1.uvod;
toHost({ type: "ready" });
