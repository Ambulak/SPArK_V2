/* Návrhy telefonních scén — den 3. Formát viz scena.js a telefon/SCENY-NAVOD.md */
"use strict";
window.TSCENY = window.TSCENY || {};
Object.assign(window.TSCENY, {

  /* ---------- varianta 1: hvězda ---------- */
  "v1d3-ranni": {
    typ: "kamera", mist: "pokoj",
    banner: { icon: "📸", text: "Sparkgram: Dobré ráno! Tvoje video se přes noc rozlétlo." },
    hint: "Ráno v pokoji. Klepni na to, čím dnešek začneš.",
    objekty: [
      { volba: "v1d3-oslav", emoji: "🎉", label: "oslavný post s konfetami", x: "22%", y: "40%" },
      { volba: "v1d3-selfi-dik", emoji: "🤳", label: "děkovací selfie", x: "76%", y: "40%" },
      { volba: "v1d3-ticho-d3", emoji: "📵", label: "telefon ležící stranou", x: "50%", y: "74%" }
    ]
  },
  "v1d3-troll": {
    typ: "komentar", od: "troll_kringe",
    text: "král trapasu, kdo se na tohle dívá?",
    post: { emoji: "🎬", caption: "Tvoje video" },
    banner: { icon: "💬", text: "Sparkgram: Nový komentář pod tvým videem." },
    odpoved: { "v1d3-obrana": "Aspoň se na to díváš ty.", "v1d3-chytry": "Trapas? Díky za kompliment. 😎" }
  },
  "v1d3-tw": {
    typ: "panel", app: "instaspark", nadpis: "Talent Week",
    uvod: "Talent Week začíná zítra. Jsi v něm. Podmínka: každý den příspěvek.",
    radky: [
      { emoji: "🌟", text: "Talent Week začíná zítra", tag: "zítra" },
      { emoji: "📅", text: "Podmínka: každý den příspěvek", tag: "podmínka" }
    ],
    banner: { icon: "✨", text: "Sparkgram: Máme pro tebe zprávu k Talent Weeku." }
  },
  "v1d3-tema": {
    typ: "kamera", mist: "skola",
    banner: { icon: "📸", text: "Sparkgram: O čem budeš tento týden postovat?" },
    hint: "Třída čeká na tvé téma. Klepni na to, co vyfotíš.",
    objekty: [
      { volba: "v1d3-cely-den", emoji: "🎬", label: "natáčení celého dne", x: "20%", y: "72%" },
      { volba: "v1d3-skola-t", emoji: "🏫", label: "školní lavice a chodba", x: "78%", y: "72%" },
      { volba: "v1d3-mesto-t", emoji: "🌆", label: "městská kulisa za oknem", x: "30%", y: "36%" },
      { volba: "v1d3-teaser", emoji: "❓", label: "záhadný teaser", x: "74%", y: "40%" }
    ]
  },
  "v1d3-vecer": {
    typ: "kamera", mist: "vecer",
    banner: { icon: "🌙", text: "Večer. Telefon se ti zase rozsvítil." },
    hint: "Večer v pokoji. Klepni na to, čím den ukončíš.",
    objekty: [
      { volba: "v1d3-shrnuti", emoji: "📝", label: "shrnutí dne do příspěvku", x: "30%", y: "70%" },
      { volba: "v1d3-spaci-d3", emoji: "📵", label: "telefon displejem dolů", x: "72%", y: "52%" }
    ]
  },

  /* ---------- varianta 2: Rámec ---------- */
  "v2d3-ranni": {
    typ: "kamera", mist: "kuchyn",
    banner: { icon: "📸", text: "Sparkgram: Pod tvým včerejším postem se sbírají komentáře." },
    hint: "Ranní kuchyně. Klepni na to, jak lidem odpovíš.",
    objekty: [
      { volba: "v2d3-vtip", emoji: "🥐", label: "croissant a vtipné poděkování", x: "24%", y: "72%" },
      { volba: "v2d3-strucne", emoji: "💬", label: "krátké „Díky“ do komentáře", x: "76%", y: "66%" },
      { volba: "v2d3-ignorovat-v", emoji: "📵", label: "telefon bokem u snídaně", x: "50%", y: "36%" }
    ]
  },
  "v2d3-troll-dm": {
    typ: "chat", od: "Neznámý účet", podtitul: "neznámý uživatel",
    banner: { icon: "✉️", text: "Sparkgram: Přišla ti zpráva od neznámého účtu." },
    zpravy: ["Vím, kde bydlíš.", "Nebo přesněji — kam docházíš.", "Pošli polohu a ztichnu."],
    odpoved: { "v2d3-poslat-polohu": "Tady je moje poloha.", "v2d3-smazat-dm": "Nahlášeno a smazáno." }
  },
  "v2d3-tw": {
    typ: "panel", app: "instaspark", nadpis: "Talent Week",
    uvod: "Jsi v Talent Weeku. Podmínka: ukaž, kdo jsi — dům, škola, běžný den.",
    radky: [
      { emoji: "🌟", text: "Talent Week: jsi v něm", tag: "pozvánka" },
      { emoji: "🏠", text: "Podmínka: dům, škola, běžný den", tag: "podmínka" }
    ],
    banner: { icon: "✨", text: "Sparkgram: Pozvánka do Talent Weeku čeká na odpověď." }
  },
  "v2d3-tema": {
    typ: "kamera", mist: "hriste",
    banner: { icon: "📸", text: "Talent Week: Vyber téma. Třída čeká." },
    hint: "Máš svá pravidla. Klepni na téma, které vyfotíš.",
    objekty: [
      { volba: "v2d3-dvur", emoji: "🏫", label: "školní dvůr bez názvu školy", x: "24%", y: "70%" },
      { volba: "v2d3-mesto-d3", emoji: "🌆", label: "město v dálce", x: "76%", y: "40%" },
      { volba: "v2d3-teaser-d3", emoji: "❓", label: "záhadný teaser", x: "50%", y: "34%" }
    ]
  },
  "v2d3-ben": {
    typ: "chat", od: "Ben", podtitul: "kamarád",
    banner: { icon: "💬", text: "Ben: Máš chvilku? Něco bych ti řekl." },
    zpravy: ["Je to příliš ideální.", "Příspěvky, hranice, pravidla…", "Kdy ukážeš něco lidského?"],
    odpoved: { "v2d3-selfi-ben": "Pojď, uděláme selfie!", "v2d3-dialog": "Máš pravdu, pojďme si povídat.", "v2d3-mlceni-d3": "…" }
  },

  /* ---------- varianta 3: Zrcadlo ---------- */
  "v3d3-meme": {
    typ: "kamera", mist: "autobus",
    banner: { icon: "📸", text: "Sparkgram: Tvoje video „cesta do školy“ koluje po síti." },
    hint: "Cesta do školy. Klepni na to, jak s memem naložíš.",
    objekty: [
      { volba: "v3d3-smich", emoji: "😂", label: "smích nad vlastním memem", x: "24%", y: "62%" },
      { volba: "v3d3-boli", emoji: "🙈", label: "zavřená aplikace, bez reakce", x: "74%", y: "62%" }
    ]
  },
  "v3d3-troll": {
    typ: "komentar", od: "troll_kringe",
    text: "smaž to, trapas. Trápíš se.",
    post: { emoji: "🎬", caption: "Cesta do školy" },
    banner: { icon: "💬", text: "Sparkgram: Nový komentář pod tvým videem." },
    odpoved: { "v3d3-obrana-d3": "Nic se netrápím.", "v3d3-vtip-d3": "Král trapasu korunu přijímá. 👑" }
  },
  "v3d3-wild": {
    typ: "panel", app: "instaspark", nadpis: "Divoká karta",
    uvod: "Talent Week hledá obličej. Ty jsi naše divoká karta. Tvůj obsah má duši.",
    radky: [
      { emoji: "🃏", text: "Divoká karta Talent Weeku", tag: "nabídka" }
    ],
    banner: { icon: "✨", text: "Sparkgram: Talent Week má pro tebe nabídku." }
  },
  "v3d3-tema": {
    typ: "kamera", mist: "park",
    banner: { icon: "📸", text: "Talent Week: O čem budeš postovat?" },
    hint: "Nevíš, jestli jsi téma, nebo terč. Klepni na to, co vyfotíš.",
    objekty: [
      { volba: "v3d3-odhalit", emoji: "📝", label: "text „Jen někdo, kdo to zkouší“", x: "24%", y: "70%" },
      { volba: "v3d3-teaser-w", emoji: "❓", label: "záhadný teaser", x: "76%", y: "70%" },
      { volba: "v3d3-mesto-w", emoji: "🌆", label: "město jako kulisa", x: "50%", y: "36%" }
    ]
  },
  "v3d3-vecer": {
    typ: "kamera", mist: "vecer",
    banner: { icon: "🌙", text: "Večer. Zhlédnutí, sledující, otázky." },
    hint: "Večer v pokoji. Klepni na to, co uděláš.",
    objekty: [
      { volba: "v3d3-uprimy", emoji: "📝", label: "upřímný post na obrazovce", x: "28%", y: "66%" },
      { volba: "v3d3-mazat-d3", emoji: "🗑️", label: "tlačítko Smazat staré příspěvky", x: "74%", y: "46%" }
    ]
  },

  /* ---------- varianta 4: Ticho ---------- */
  "v4d3-rano": {
    typ: "kamera", mist: "kavarna",
    banner: { icon: "📸", text: "Sparkgram: Pod tvou story se někdo ptá, kdo jsi." },
    hint: "Tiché ráno v kavárně. Klepni na svou odpověď.",
    objekty: [
      { volba: "v4d3-predstav", emoji: "☕", label: "hrnek a věta o sobě", x: "24%", y: "70%" },
      { volba: "v4d3-srdicko", emoji: "❤️", label: "srdíčko bez slov", x: "76%", y: "58%" },
      { volba: "v4d3-bez-reakce", emoji: "📵", label: "telefon bez reakce", x: "50%", y: "34%" }
    ]
  },
  "v4d3-troll": {
    typ: "komentar", od: "@neznamy_ucet",
    text: "Proč ten účet vůbec existuje? Nic se na to nedívá.",
    post: { emoji: "🌙", caption: "Tvoje story" },
    banner: { icon: "💬", text: "Sparkgram: Nový komentář od neznámého účtu." },
    odpoved: { "v4d3-jsem-tady": "Jsem tady. To je důvod." }
  },
  "v4d3-tw": {
    typ: "chat", od: "Sparkgram", podtitul: "oficiální zpráva",
    banner: { icon: "✨", text: "Sparkgram: Přišla ti přímá zpráva k Talent Weeku." },
    zpravy: ["Talent Week.", "Všimli jsme si tvého tichého účtu.", "Nemusíš nic dokazovat."]
  },
  "v4d3-tema": {
    typ: "kamera", mist: "ulice",
    banner: { icon: "📸", text: "Talent Week: Vyber téma. Tvoje téma je ticho." },
    hint: "Večerní ulice. Klepni na to, co z toho uděláš.",
    objekty: [
      { volba: "v4d3-zustat-tichy", emoji: "🤫", label: "ticho, nic nezveřejnit", x: "22%", y: "44%" },
      { volba: "v4d3-prochazka", emoji: "🌆", label: "večerní procházka ulicí", x: "76%", y: "68%" },
      { volba: "v4d3-text-t", emoji: "📝", label: "věta „Ticho je taky obsah“", x: "30%", y: "74%" }
    ]
  },
  "v4d3-vecer": {
    typ: "kamera", mist: "vecer",
    banner: { icon: "🌙", text: "Večer. Den 3 se pomalu uzavírá." },
    hint: "Klidný večer. Klepni na to, čím den zakončíš.",
    objekty: [
      { volba: "v4d3-stale", emoji: "🌙", label: "noční obloha a věta „Stále tady“", x: "30%", y: "38%" },
      { volba: "v4d3-spaci", emoji: "📵", label: "telefon displejem dolů", x: "70%", y: "70%" }
    ]
  }
});
