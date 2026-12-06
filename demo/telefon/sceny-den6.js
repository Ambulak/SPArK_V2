/* Návrhy telefonních scén — den 6. Formát viz scena.js a telefon/SCENY-NAVOD.md */
"use strict";
window.TSCENY = window.TSCENY || {};
Object.assign(window.TSCENY, {
  /* ---------- Varianta 1 (id 19) ---------- */
  "d6v1-s1": {
    typ: "kamera", mist: "kuchyn",
    banner: { icon: "📸", text: "Sparkgram: Talent Week skončil. Podívej se na výsledky." },
    hint: "Snídaně v kuchyni, máma stojí ve dveřích. Klepni na to, co uděláš.",
    objekty: [
      { volba: "d6v1-s1-a", emoji: "🏆", label: "velký nápis VÝHRA", x: "26%", y: "70%" },
      { volba: "d6v1-s1-b", emoji: "📝", label: "skromná věta o týdnu", x: "72%", y: "40%" },
      { volba: "d6v1-s1-c", emoji: "📵", label: "odložený telefon", x: "70%", y: "76%" }
    ]
  },
  "d6v1-s2": {
    typ: "komentar", od: "@tichy_ctenar",
    text: "Díky tobě jsem taky začal postovat. Bylo to poprvé, co jsem něco udělal pro sebe.",
    banner: { icon: "💬", text: "Sparkgram: Nový komentář pod tvým příspěvkem." },
    odpoved: {
      "d6v1-s2-a": "Tohle je nejlepší komentář, jaký jsem kdy dostal.",
      "d6v1-s2-b": "❤️"
    }
  },
  "d6v1-s3": {
    typ: "chat", od: "Ben", podtitul: "kamarád",
    banner: { icon: "💬", text: "Ben: Podívej, co jsem našel…" },
    zpravy: ["Koukni, hledám @mika.v. Profil je pořád prázdný.", "Chci dát story. Jen fotku a jednu větu.", "Nezasloužil si zmizet jen tak."],
    odpoved: { "d6v1-s3-a": "Jo, večer to spolu dáme.", "d6v1-s3-b": "Radši si to dej sám.", "d6v1-s3-c": "Musím si to promyslet." }
  },
  "d6v1-s4": {
    typ: "chat", od: "Máma", podtitul: "doma",
    banner: { icon: "💬", text: "Máma: Můžu na chvíli za tebou?" },
    zpravy: ["Stojím u dveří tvého pokoje.", "Chtěla bych vidět, co děláš.", "Co je vlastně tvoje práce?"],
    odpoved: { "d6v1-s4-a": "Pojď dál, ukážu ti to.", "d6v1-s4-b": "Není se na co koukat.", "d6v1-s4-c": "Ukážu ti jen čísla." }
  },
  "d6v1-s5": {
    typ: "kamera", mist: "vecer",
    banner: { icon: "🌙", text: "Telefon: Den se chýlí ke konci." },
    hint: "Večer v pokoji. Klepni na to, co uděláš s dnešním dnem.",
    objekty: [
      { volba: "d6v1-s5-a", emoji: "📝", label: "post o dobrém dni", x: "28%", y: "66%" },
      { volba: "d6v1-s5-b", emoji: "📴", label: "zavřená aplikace", x: "72%", y: "52%" }
    ]
  },

  /* ---------- Varianta 2 (id 20) ---------- */
  "d6v2-s1": {
    typ: "kamera", mist: "kuchyn",
    banner: { icon: "📸", text: "Sparkgram: Talent Week skončil. Podívej se na výsledky." },
    hint: "Snídaně v kuchyni, máma se ptá na druhé místo. Co uděláš?",
    objekty: [
      { volba: "d6v2-s1-a", emoji: "🗣️", label: "říct mámě pravdu", x: "24%", y: "40%" },
      { volba: "d6v2-s1-b", emoji: "🥈", label: "post o druhém místě", x: "72%", y: "42%" },
      { volba: "d6v2-s1-c", emoji: "📵", label: "odložený telefon", x: "48%", y: "76%" }
    ]
  },
  "d6v2-s2": {
    typ: "komentar", od: "@tichy_ctenar",
    text: "Respektuju, že tvůj profil neukazuje všechno. Nikdo jiný to neudělal tak jako ty. Díky, že zůstáváš sebou.",
    banner: { icon: "💬", text: "Sparkgram: Někdo ti napsal komentář." },
    odpoved: {
      "d6v2-s2-a": "Děkuju, že to vidíš.",
      "d6v2-s2-b": "❤️"
    }
  },
  "d6v2-s3": {
    typ: "chat", od: "Ben", podtitul: "kamarád",
    banner: { icon: "💬", text: "Ben: Podívej, co jsem našel…" },
    zpravy: ["Koukni, hledám @mika.v. Profil je pořád prázdný.", "Chci dát story. Jen fotku a jednu větu.", "Vím, že to není jednoduché."],
    odpoved: { "d6v2-s3-a": "Jo, večer to spolu dáme.", "d6v2-s3-b": "Radši si to dej sám.", "d6v2-s3-c": "Musím si to promyslet." }
  },
  "d6v2-s4": {
    typ: "chat", od: "Máma", podtitul: "doma",
    banner: { icon: "💬", text: "Máma: Můžu na chvíli za tebou?" },
    zpravy: ["Stojím u dveří tvého pokoje.", "Chtěla bych vidět, co děláš.", "Co je vlastně tvoje práce?"],
    odpoved: { "d6v2-s4-a": "Pojď dál, ukážu ti to.", "d6v2-s4-b": "Není se na co koukat.", "d6v2-s4-c": "Ukážu ti jen čísla." }
  },
  "d6v2-s5": {
    typ: "kamera", mist: "vecer",
    banner: { icon: "🌙", text: "Telefon: Den se chýlí ke konci." },
    hint: "Večer v pokoji. Klepni na to, co uděláš s dnešním dnem.",
    objekty: [
      { volba: "d6v2-s5-a", emoji: "📝", label: "post o dobrém dni", x: "28%", y: "66%" },
      { volba: "d6v2-s5-b", emoji: "📴", label: "zavřená aplikace", x: "72%", y: "52%" }
    ]
  },

  /* ---------- Varianta 3 (id 21) ---------- */
  "d6v3-s1": {
    typ: "kamera", mist: "pokoj",
    banner: { icon: "📸", text: "Sparkgram: Přišly výsledky Talent Weeku." },
    hint: "Ráno v posteli, telefon už svítí. Klepni na to, co uděláš.",
    objekty: [
      { volba: "d6v3-s1-a", emoji: "🎬", label: "reel z celého týdne", x: "26%", y: "70%" },
      { volba: "d6v3-s1-b", emoji: "📝", label: "poděkování textem", x: "72%", y: "40%" },
      { volba: "d6v3-s1-c", emoji: "📴", label: "zavřená aplikace", x: "70%", y: "76%" }
    ]
  },
  "d6v3-s2": {
    typ: "komentar", od: "@tichy_ctenar",
    text: "Díky tobě jsem si uvědomil, že postovat není o číslech. Taky jsem začal, ale jen pro sebe.",
    banner: { icon: "💬", text: "Sparkgram: Nový komentář pod včerejším příspěvkem." },
    odpoved: {
      "d6v3-s2-a": "Postuj hlavně pro sebe, to je správně.",
      "d6v3-s2-b": "…"
    }
  },
  "d6v3-s3": {
    typ: "kamera", mist: "jidelna",
    banner: { icon: "📸", text: "Ben: To meme je pod tvým profilem pořád." },
    hint: "Oběd ve školní jídelně. Ben ukazuje na to meme. Co s ním?",
    objekty: [
      { volba: "d6v3-s3-a", emoji: "🗑️", label: "tlačítko Smazat", x: "26%", y: "68%" },
      { volba: "d6v3-s3-b", emoji: "📌", label: "meme zůstane na profilu", x: "72%", y: "42%" },
      { volba: "d6v3-s3-c", emoji: "🪞", label: "fotka v zrcadle", x: "68%", y: "76%" }
    ]
  },
  "d6v3-s4": {
    typ: "chat", od: "Máma", podtitul: "doma",
    banner: { icon: "💬", text: "Máma: Můžu na chvíli za tebou?" },
    zpravy: ["Stojím u dveří tvého pokoje.", "Můžu dovnitř?", "Ukaž mi, co přesně děláš."],
    odpoved: { "d6v3-s4-a": "Pojď, ukážu ti všechno.", "d6v3-s4-b": "Teď nemůžu, mami.", "d6v3-s4-c": "Ukážu ti jen statistiky." }
  },
  "d6v3-s5": {
    typ: "kamera", mist: "vecer",
    banner: { icon: "🌙", text: "Telefon: Den se chýlí ke konci." },
    hint: "Noc v pokoji. Klepni na to, čím den zakončíš.",
    objekty: [
      { volba: "d6v3-s5-a", emoji: "🌌", label: "fotka noční oblohy", x: "26%", y: "40%" },
      { volba: "d6v3-s5-b", emoji: "📴", label: "telefon na nabíječce", x: "72%", y: "42%" },
      { volba: "d6v3-s5-c", emoji: "📓", label: "papírový sešit", x: "48%", y: "76%" }
    ]
  },

  /* ---------- Varianta 4 (id 22) ---------- */
  "d6v4-s1": {
    typ: "kamera", mist: "pokoj",
    banner: { icon: "📸", text: "Sparkgram: Přišly výsledky Talent Weeku." },
    hint: "Ráno v posteli, telefon už svítí. Klepni na to, co uděláš.",
    objekty: [
      { volba: "d6v4-s1-a", emoji: "📝", label: "poděkování za zmínku", x: "26%", y: "70%" },
      { volba: "d6v4-s1-b", emoji: "🎉", label: "post na oslavu", x: "72%", y: "40%" },
      { volba: "d6v4-s1-c", emoji: "📴", label: "zavřená aplikace", x: "70%", y: "76%" }
    ]
  },
  "d6v4-s2": {
    typ: "komentar", od: "@tichy_ctenar",
    text: "Díky tobě jsem začal postovat taky. Byla to první věc, kterou jsem kdy udělal pro sebe.",
    post: { emoji: "🌙", caption: "Tichý příspěvek" },
    banner: { icon: "💬", text: "Sparkgram: Nový komentář pod tvým tichým postem." },
    odpoved: {
      "d6v4-s2-a": "Pro sebe je přesně správně.",
      "d6v4-s2-b": "…"
    }
  },
  "d6v4-s3": {
    typ: "chat", od: "Ben", podtitul: "kamarád",
    banner: { icon: "💬", text: "Ben: Pořád na něj myslím…" },
    zpravy: ["@mika.v mi nejde z hlavy.", "Sledoval tě, když tě skoro nikdo nesledoval.", "Chci o něm dát krátký, tichý post."],
    odpoved: { "d6v4-s3-a": "Jo, poděkujeme mu postem.", "d6v4-s3-b": "Nech to být.", "d6v4-s3-c": "Nevím, uvidím." }
  },
  "d6v4-s4": {
    typ: "chat", od: "Máma", podtitul: "doma",
    banner: { icon: "💬", text: "Máma: Můžu na chvíli za tebou?" },
    zpravy: ["Stojím u dveří tvého pokoje.", "Můžu dovnitř?", "Chci se podívat, co přesně děláš."],
    odpoved: { "d6v4-s4-a": "Pojď, ukážu ti všechno.", "d6v4-s4-b": "Teď nemůžu, mami.", "d6v4-s4-c": "Ukážu ti jen statistiky." }
  },
  "d6v4-s5": {
    typ: "kamera", mist: "vecer",
    banner: { icon: "🌙", text: "Telefon: Den se chýlí ke konci." },
    hint: "Noc v pokoji. Klepni na to, čím den zakončíš.",
    objekty: [
      { volba: "d6v4-s5-a", emoji: "🌌", label: "tichý pozdrav s oblohou", x: "28%", y: "52%" },
      { volba: "d6v4-s5-b", emoji: "📴", label: "telefon na nabíječce", x: "72%", y: "52%" }
    ]
  }
});
