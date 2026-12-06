/* Návrhy telefonních scén — den 2 (všechny 4 varianty, 20 scén). Formát viz scena.js a telefon/SCENY-NAVOD.md */
"use strict";
window.TSCENY = window.TSCENY || {};
Object.assign(window.TSCENY, {

  /* ============ varianta v3 — Zrcadlo ============ */
  "v3-ranni": {
    typ: "kamera", mist: "pokoj",
    banner: { icon: "📸", text: "Sparkgram: Nový den. Jak ho dnes začneš?" },
    hint: "Ráno u okna. Klepni na to, co uděláš.",
    objekty: [
      { volba: "v3-dalsi-video", emoji: "🎬", label: "video z okna", x: "72%", y: "34%" },
      { volba: "v3-text", emoji: "📝", label: "zápisník s textem", x: "26%", y: "68%" },
      { volba: "v3-bez-postu", emoji: "📵", label: "telefon schovaný v kapse", x: "68%", y: "72%" }
    ]
  },
  "v3-chodba": {
    typ: "chat", od: "Spolužák", podtitul: "ze školy",
    banner: { icon: "💬", text: "Spolužák: Hele, ty jsi ze Sparkgramu, viď?" },
    zpravy: ["Hele, ty jsi ze Sparkgramu, viď?", "A co? 😏", "Celá chodba se za vámi otáčí."],
    odpoved: { "v3-a-co": "Jo, a co?", "v3-popreni": "To nemyslím vážně, to je fake…", "v3-smich": "Haha, jo, trapný post 😂" }
  },
  "v3-ben": {
    typ: "chat", od: "Ben", podtitul: "kamarád",
    banner: { icon: "💬", text: "Ben: Můžu se tě na něco zeptat?" },
    zpravy: ["Je to jako křičet do prázdna.", "Proč to vlastně děláš?"],
    odpoved: { "v3-prorazi": "Jednou to prorazí.", "v3-pro-sebe": "Dělám to pro sebe." }
  },
  "v3-mika": {
    typ: "panel", app: "instaspark", nadpis: "Nový sledující", uvod: "Velký účet tě právě začal sledovat. @mika.v: „Zajímavý profil. Co postuješ?“",
    radky: [{ emoji: "🌌", text: "@mika.v", tag: "sleduje tě" }],
    banner: { icon: "👤", text: "Sparkgram: @mika.v tě začal sledovat a napsal ti." }
  },
  "v3-vecer": {
    typ: "kamera", mist: "vecer",
    banner: { icon: "🌙", text: "Sparkgram: Večer sis otevřel svůj profil." },
    hint: "Večer prohlížíš starší příspěvky. Klepni na to, co s nimi uděláš.",
    objekty: [
      { volba: "v3-smazat", emoji: "🗑️", label: "tlačítko Smazat", x: "26%", y: "42%" },
      { volba: "v3-nechat", emoji: "🗂️", label: "všechny staré příspěvky", x: "72%", y: "42%" },
      { volba: "v3-stale-tady", emoji: "📝", label: "upřímný nový post", x: "50%", y: "74%" }
    ]
  },

  /* ============ varianta v4 — Ticho ============ */
  "v4-rano": {
    typ: "kamera", mist: "kuchyn",
    banner: { icon: "☕", text: "Sparkgram: Tiché ráno. Co s ním uděláš?" },
    hint: "Ranní stůl v kuchyni. Klepni na to, co uděláš.",
    objekty: [
      { volba: "v4-kava", emoji: "☕", label: "hrnek s kávou", x: "28%", y: "66%" },
      { volba: "v4-croissant", emoji: "🥐", label: "croissant na talíři", x: "68%", y: "70%" },
      { volba: "v4-den-pro-sebe", emoji: "📵", label: "vypnutý telefon", x: "50%", y: "36%" }
    ]
  },
  "v4-ben-otazka": {
    typ: "chat", od: "Ben", podtitul: "kamarád",
    banner: { icon: "💬", text: "Ben: Co se stalo?" },
    zpravy: ["Co se stalo?", "Včera byl tvůj profil všude a dnes nic."],
    odpoved: { "v4-pomalu": "Jde to pomalu.", "v4-nejsem-pro-to": "Možná to není pro mě.", "v4-uvidime": "Uvidíme." }
  },
  "v4-mika": {
    typ: "chat", od: "@mika.v", podtitul: "velký účet",
    banner: { icon: "💬", text: "@mika.v: Napsal ti velký účet." },
    zpravy: ["Tichý profil.", "To je vzácné."],
    odpoved: { "v4-dik": "Díky, že jsi tady." }
  },
  "v4-ben-sdileni": {
    typ: "panel", app: "instaspark", nadpis: "Benova nabídka", uvod: "Ben: „Mám čtyři sta sledujících. Sdílím tvůj profil — zvedne ti to čísla.“",
    radky: [{ emoji: "🧑", text: "Ben nabízí sdílení tvého profilu", tag: "nabídka" }],
    banner: { icon: "💬", text: "Ben: Mám pro tebe nabídku." }
  },
  "v4-vecer-krize": {
    typ: "kamera", mist: "pokoj",
    banner: { icon: "🌙", text: "Večer. V telefonu je ticho a v pokoji taky." },
    hint: "Má tohle smysl? Klepni na to, co uděláš.",
    objekty: [
      { volba: "v4-stale-tady", emoji: "📝", label: "upřímný post „Stále tady“", x: "30%", y: "66%" },
      { volba: "v4-odpojit", emoji: "🔌", label: "zavřít aplikaci", x: "70%", y: "42%" }
    ]
  },

  /* ============ varianta v1 — Horečka ============ */
  "v1-ranni": {
    typ: "kamera", mist: "pokoj",
    banner: { icon: "📸", text: "Sparkgram: Nový den, nové možnosti." },
    hint: "Ráno v pokoji. Klepni na to, co uděláš.",
    objekty: [
      { volba: "v1-video-rutina", emoji: "🎬", label: "video ranní rutiny", x: "26%", y: "66%" },
      { volba: "v1-text", emoji: "📝", label: "text „Dnes naplno“", x: "72%", y: "40%" },
      { volba: "v1-rano-pro-sebe", emoji: "🛏️", label: "ráno jen pro sebe", x: "72%", y: "76%" }
    ]
  },
  "v1-ben-selfi": {
    typ: "kamera", mist: "autobus",
    banner: { icon: "🚌", text: "Ben: Pojď, dneska se vyfotíme spolu." },
    hint: "Zastávka u školy. Klepni na to, co uděláš.",
    objekty: [
      { volba: "v1-selfi-ben", emoji: "🤳", label: "selfie s Benem", x: "30%", y: "56%" },
      { volba: "v1-bez-selfi", emoji: "🙅", label: "„Dneska ne.“", x: "70%", y: "56%" }
    ]
  },
  "v1-mika": {
    typ: "panel", app: "instaspark", nadpis: "Nový sledující", uvod: "Velký účet tě začal sledovat. @mika.v: „Sledovat zpět?“",
    radky: [{ emoji: "🌌", text: "@mika.v", tag: "sleduje tě" }],
    banner: { icon: "👤", text: "Sparkgram: @mika.v tě začal sledovat a napsal ti." }
  },
  "v1-obed-ben": {
    typ: "kamera", mist: "jidelna",
    banner: { icon: "🍝", text: "Ben: Chci ti u oběda něco říct." },
    hint: "Oběd ve školní jídelně. Klepni na to, co uděláš.",
    objekty: [
      { volba: "v1-prace-bro", emoji: "🍝", label: "stůl plný spolužáků", x: "34%", y: "62%" },
      { volba: "v1-hodina-bez", emoji: "📵", label: "telefon schovaný v tašce", x: "72%", y: "62%" }
    ]
  },
  "v1-studio": {
    typ: "chat", od: "@studio.sedm", podtitul: "účet se 400 tisíci sledujících",
    banner: { icon: "💬", text: "@studio.sedm: Máme pro tebe nabídku." },
    zpravy: ["Líbí se nám tvůj obsah.", "Máme nabídku. Ozvi se."],
    odpoved: { "v1-prijmout": "Beru to hned.", "v1-vyjednat": "Nejdřív probereme podmínky.", "v1-odmitnout": "Děkuju, ale ne." }
  },

  /* ============ varianta v2 — Hranice ============ */
  "v2-ranni": {
    typ: "kamera", mist: "kuchyn",
    banner: { icon: "📸", text: "Sparkgram: Ráno u snídaně. Co dnes ukážeš?" },
    hint: "Ranní stůl v kuchyni. Klepni na to, co vyfotíš.",
    objekty: [
      { volba: "v2-croissant", emoji: "🥐", label: "croissant na talíři", x: "26%", y: "70%" },
      { volba: "v2-okno", emoji: "🪟", label: "výhled z okna", x: "74%", y: "34%" },
      { volba: "v2-text", emoji: "📓", label: "sešit s textem", x: "66%", y: "72%" }
    ]
  },
  "v2-spoluzacka": {
    typ: "chat", od: "Spolužačka", podtitul: "z vedlejší třídy",
    banner: { icon: "💬", text: "Spolužačka: Hele, ty postuješ město…" },
    zpravy: ["Hele, ty postuješ město…", "Ale kde vlastně bydlíš? 😏"],
    odpoved: { "v2-hranice": "To ti neřeknu 🙂", "v2-mesto": "Ve městě, jo.", "v2-utek": "Musím běžet, pa!" }
  },
  "v2-ben-dum": {
    typ: "kamera", mist: "chodba",
    banner: { icon: "💬", text: "Ben: Mám nápad na další příspěvek." },
    hint: "Chodba u vás doma. Klepni na to, co uděláš.",
    objekty: [
      { volba: "v2-dvere", emoji: "🚪", label: "dveře bez čísla", x: "26%", y: "46%" },
      { volba: "v2-cely-dum", emoji: "🏠", label: "celý dům", x: "74%", y: "46%" },
      { volba: "v2-ne", emoji: "✋", label: "„Dnes ne.“", x: "50%", y: "76%" }
    ]
  },
  "v2-mika-skola": {
    typ: "chat", od: "@mika.v", podtitul: "velký účet",
    banner: { icon: "💬", text: "@mika.v: Poslal ti zprávu." },
    zpravy: ["Zajímavý profil.", "Do jaké chodíš školy?"],
    odpoved: { "v2-rec-skolu": "Chodím do …", "v2-humor": "To ti nevím, pane. 😄" }
  },
  "v2-vecer-fotka": {
    typ: "kamera", mist: "vecer",
    banner: { icon: "🖼️", text: "Sparkgram: V galerii máš starou rodinnou fotku." },
    hint: "Večer v pokoji. Klepni na to, co s fotkou uděláš.",
    objekty: [
      { volba: "v2-postnout", emoji: "🖼️", label: "rodinná fotka v galerii", x: "26%", y: "46%" },
      { volba: "v2-strop", emoji: "📷", label: "fotka stropu", x: "74%", y: "46%" },
      { volba: "v2-bez-fotky", emoji: "📵", label: "zavřená galerie", x: "50%", y: "76%" }
    ]
  }

});
