/* Návrhy telefonních scén — den 5. Formát viz scena.js a telefon/SCENY-NAVOD.md */
"use strict";
window.TSCENY = window.TSCENY || {};
Object.assign(window.TSCENY, {
  /* ---------- VERZE 1 (id 15) ---------- */
  "d5v1-s1": {
    typ: "komentar", od: "@tereza_k", text: "Tak tady to začalo? Už tehdy to mělo něco do sebe!",
    post: { emoji: "🌅", caption: "Můj první post z prvního rána" },
    banner: { icon: "💬", text: "Sparkgram: Pod tvým úplně prvním postem se něco děje." },
    odpoved: { "d5v1-s1-a": "Jo, tady to začalo. Díky!", "d5v1-s1-b": "(odložíš telefon)", "d5v1-s1-c": "Chystám video: Od prvního rána až sem." }
  },
  "d5v1-s2": {
    typ: "chat", od: "Ben", podtitul: "kamarád",
    banner: { icon: "💬", text: "Ben: Pojď se na něco podívat." },
    zpravy: ["Co je s @mika.v?", "Má prázdný profil. Zmizel bez slova.", "Nevíš o tom něco?"],
    odpoved: { "d5v1-s2-a": "Nevím nic.", "d5v1-s2-b": "Mluvili jsme, nevím, co se stalo.", "d5v1-s2-c": "…" },
    reakce: { "d5v1-s2-a": "Jasně.", "d5v1-s2-b": "Ptal se tě na něco divného?", "d5v1-s2-c": "Okay, tady to nechám." }
  },
  "d5v1-s3": {
    typ: "kamera", mist: "jidelna",
    banner: { icon: "🏆", text: "Talent Week: Dnes se rozhodne o vítězi týdne." },
    hint: "Obědová pauza, finále Talent Weeku. Klepni na to, čím uzavřeš týden.",
    objekty: [
      { volba: "d5v1-s3-a", emoji: "🎥", label: "video z celého dne", x: "26%", y: "40%" },
      { volba: "d5v1-s3-b", emoji: "🌤️", label: "obloha za oknem", x: "74%", y: "36%" },
      { volba: "d5v1-s3-c", emoji: "📵", label: "zavřená aplikace", x: "50%", y: "74%" }
    ]
  },
  "d5v1-s4": {
    typ: "panel", app: "instaspark", nadpis: "Sparkgram Partner", uvod: "Sparkgram ti nabízí status Sparkgram Partner. Přijímáš?",
    radky: [{ emoji: "🏅", text: "Status Sparkgram Partner", tag: "nabídka" }],
    banner: { icon: "🏅", text: "Sparkgram: Máme pro tebe nabídku." }
  },
  "d5v1-s5": {
    typ: "kamera", mist: "pokoj",
    banner: { icon: "🌙", text: "Večer v pokoji: čísla na obrazovce." },
    hint: "Díváš se na svůj profil a ptáš se, o co tu jde. Klepni na svou odpověď.",
    objekty: [
      { volba: "d5v1-s5-a", emoji: "💬", label: "post „Je to o lajcích“", x: "28%", y: "44%" },
      { volba: "d5v1-s5-b", emoji: "📱", label: "telefon bez odpovědi", x: "72%", y: "44%" },
      { volba: "d5v1-s5-c", emoji: "📓", label: "deník na stole", x: "50%", y: "76%" }
    ]
  },

  /* ---------- VERZE 2 (id 16) ---------- */
  "d5v2-s1": {
    typ: "komentar", od: "@cizi_ucet_431", text: "Tohle jsi ty? To jsme nečekali.",
    post: { emoji: "🪟", caption: "Starý výhled z okna" },
    banner: { icon: "💬", text: "Sparkgram: Tvůj starý post s oknem se šíří dál." },
    odpoved: { "d5v2-s1-a": "Ano. A tohle už nezopakuju.", "d5v2-s1-b": "(nic nenapíšeš)", "d5v2-s1-c": "Díky, že jste to viděli. Teď koukněte na dnešek." }
  },
  "d5v2-s2": {
    typ: "chat", od: "Ben", podtitul: "kamarád",
    banner: { icon: "💬", text: "Ben: Můžu se tě na něco zeptat?" },
    zpravy: ["Co je s @mika.v?", "Má prázdný profil. Zmizel bez slova.", "Nevíš o tom nic?"],
    odpoved: { "d5v2-s2-a": "Nevím nic.", "d5v2-s2-b": "Mluvili jsme, nevím, co se stalo.", "d5v2-s2-c": "…" },
    reakce: { "d5v2-s2-a": "Jasně.", "d5v2-s2-b": "Ptal se tě na něco divného?", "d5v2-s2-c": "Okay, tady to nechám." }
  },
  "d5v2-s3": {
    typ: "kamera", mist: "jidelna",
    banner: { icon: "🏆", text: "Talent Week: Poslední den, poslední post." },
    hint: "Oběd a finále Talent Weeku. Klepni na to, co zveřejníš.",
    objekty: [
      { volba: "d5v2-s3-a", emoji: "🤳", label: "selfie s Benem a partou", x: "26%", y: "56%" },
      { volba: "d5v2-s3-b", emoji: "🌤️", label: "obloha za oknem", x: "74%", y: "36%" },
      { volba: "d5v2-s3-c", emoji: "📵", label: "žádný post", x: "62%", y: "76%" }
    ]
  },
  "d5v2-s4": {
    typ: "panel", app: "instaspark", nadpis: "Sparkgram Partner", uvod: "Sparkgram ti nabízí status Sparkgram Partner. Přijímáš?",
    radky: [{ emoji: "🏅", text: "Status Sparkgram Partner", tag: "nabídka" }],
    banner: { icon: "🏅", text: "Sparkgram: Přišla ti nabídka." }
  },
  "d5v2-s5": {
    typ: "kamera", mist: "vecer",
    banner: { icon: "🌙", text: "Večer: dnes jsi řekl(a) několikrát „ne“." },
    hint: "Večer v pokoji. Klepni na to, jak dnešek zakončíš.",
    objekty: [
      { volba: "d5v2-s5-a", emoji: "✋", label: "post o hranicích", x: "28%", y: "44%" },
      { volba: "d5v2-s5-b", emoji: "🔌", label: "telefon v nabíječce", x: "72%", y: "46%" },
      { volba: "d5v2-s5-c", emoji: "🛏️", label: "postel", x: "50%", y: "76%" }
    ]
  },

  /* ---------- VERZE 3 (id 17) ---------- */
  "d5v3-s1": {
    typ: "kamera", mist: "pokoj",
    banner: { icon: "💬", text: "Sparkgram: Tvůj starý post z cesty do školy se vrací." },
    hint: "Ráno v posteli. Pod starým postem přibývají komentáře. Klepni na to, co uděláš.",
    objekty: [
      { volba: "d5v3-s1-a", emoji: "💬", label: "komentáře pod postem", x: "28%", y: "42%" },
      { volba: "d5v3-s1-b", emoji: "📱", label: "telefon jen na čtení", x: "72%", y: "44%" },
      { volba: "d5v3-s1-c", emoji: "🙏", label: "nový post s poděkováním", x: "50%", y: "76%" }
    ]
  },
  "d5v3-s2": {
    typ: "chat", od: "Ben", podtitul: "kamarád",
    banner: { icon: "💬", text: "Ben: Tohle se musíš podívat." },
    zpravy: ["Ten @mika.v, co ti psal. Pojď se podívat.", "Profil je prázdný, jen šedá obrazovka."],
    odpoved: { "d5v3-s2-a": "Kdo to je? Já ho neznám.", "d5v3-s2-b": "Včera jsme se domluvili, dneska nic.", "d5v3-s2-c": "…" },
    reakce: { "d5v3-s2-b": "Tak to je divný." }
  },
  "d5v3-s3": {
    typ: "kamera", mist: "skola",
    banner: { icon: "🏆", text: "Talent Week: Poslední hodina, poslední post." },
    hint: "Školní dvůr, poslední post týdne. Klepni na to, co zveřejníš.",
    objekty: [
      { volba: "d5v3-s3-a", emoji: "🎞️", label: "reel z celého týdne", x: "26%", y: "46%" },
      { volba: "d5v3-s3-b", emoji: "🙌", label: "poděkování těm, co zůstali", x: "74%", y: "46%" },
      { volba: "d5v3-s3-c", emoji: "📵", label: "zavřená aplikace", x: "50%", y: "76%" }
    ]
  },
  "d5v3-s4": {
    typ: "panel", app: "instaspark", nadpis: "Divoká karta Talent Weeku", uvod: "Vybrali jsme tě do programu Sparkgram Partner jako divokou kartu Talent Weeku. Přijímáš?",
    radky: [{ emoji: "🏅", text: "Program Sparkgram Partner", tag: "nabídka" }],
    banner: { icon: "🏅", text: "Sparkgram: Vybrali jsme tě. Podívej se na zprávu." }
  },
  "d5v3-s5": {
    typ: "kamera", mist: "pokoj",
    banner: { icon: "🌙", text: "Večer v pokoji: čísla zhlédnutí." },
    hint: "Sedíš nad čísly. Klepni na to, jak den zakončíš.",
    objekty: [
      { volba: "d5v3-s5-a", emoji: "🪟", label: "výhled z okna a text", x: "28%", y: "36%" },
      { volba: "d5v3-s5-b", emoji: "🔌", label: "telefon v nabíječce", x: "72%", y: "58%" },
      { volba: "d5v3-s5-c", emoji: "🛏️", label: "postel", x: "30%", y: "78%" }
    ]
  },

  /* ---------- VERZE 4 (id 18) ---------- */
  "d5v4-s1": {
    typ: "komentar", od: "@cizi_ucet_217", text: "Tohle je ale klidný. Kdo tohle vlastně je?",
    post: { emoji: "🖼️", caption: "Tvůj tichý post z týdne" },
    banner: { icon: "💬", text: "Sparkgram: Pod tvým postem přibývají komentáře." },
    odpoved: { "d5v4-s1-a": "Díky všem, co jste napsali!", "d5v4-s1-b": "(jen čteš)", "d5v4-s1-c": "dík." }
  },
  "d5v4-s2": {
    typ: "chat", od: "Ben", podtitul: "kamarád",
    banner: { icon: "💬", text: "Ben: Pojď se na něco podívat." },
    zpravy: ["Ten @mika.v, co tě sledoval. Pojď se podívat.", "Profil je prázdný, jen šedá obrazovka."],
    odpoved: { "d5v4-s2-a": "Kdo to je? Já ho neznám.", "d5v4-s2-b": "Včera mi psal, dneska nic.", "d5v4-s2-c": "…" },
    reakce: { "d5v4-s2-b": "Tak to je divný." }
  },
  "d5v4-s3": {
    typ: "kamera", mist: "skola",
    banner: { icon: "🏆", text: "Talent Week: Poslední hodina, poslední šance." },
    hint: "Školní dvůr plný hluku. Klepni na to, co zveřejníš.",
    objekty: [
      { volba: "d5v4-s3-a", emoji: "🙌", label: "tichý post „TW končí. Dík.“", x: "26%", y: "44%" },
      { volba: "d5v4-s3-b", emoji: "🚶", label: "video cesty domů", x: "74%", y: "44%" },
      { volba: "d5v4-s3-c", emoji: "📵", label: "zavřená aplikace", x: "50%", y: "76%" }
    ]
  },
  "d5v4-s4": {
    typ: "panel", app: "instaspark", nadpis: "Tichý a autentický styl", uvod: "Vybrali jsme tě do programu Partner za tichý a autentický styl. Přijímáš?",
    radky: [{ emoji: "🏅", text: "Program Sparkgram Partner", tag: "nabídka" }],
    banner: { icon: "🏅", text: "Sparkgram: Vybrali jsme tě. Podívej se na zprávu." }
  },
  "d5v4-s5": {
    typ: "kamera", mist: "vecer",
    banner: { icon: "🌙", text: "Večer: čísla zhlédnutí na obrazovce." },
    hint: "Večer v pokoji. Klepni na to, jak den zakončíš.",
    objekty: [
      { volba: "d5v4-s5-a", emoji: "🌙", label: "post „den byl klidný“", x: "28%", y: "40%" },
      { volba: "d5v4-s5-b", emoji: "🔌", label: "telefon v nabíječce", x: "72%", y: "52%" },
      { volba: "d5v4-s5-c", emoji: "🛏️", label: "postel", x: "30%", y: "78%" }
    ]
  }
});
