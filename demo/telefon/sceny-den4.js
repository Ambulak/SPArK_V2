/* Návrhy telefonních scén — den 4. Formát viz scena.js a telefon/SCENY-NAVOD.md */
"use strict";
window.TSCENY = window.TSCENY || {};
Object.assign(window.TSCENY, {
  /* ===== Varianta 1 (11) ===== */
  "d4v1-s1": {
    typ: "chat", od: "Máma", podtitul: "máma",
    banner: { icon: "💬", text: "Máma: Stojí ve dveřích a chce si s tebou promluvit." },
    zpravy: ["Je půl sedmé a já už stojím u tvých dveří 🥛", "Existuje za oknem ještě něco jiného než telefon?", "Co s ním děláš celý den? Hodně se změnilo."],
    odpoved: { "d4v1-s1-a": "Je to Talent Week, mami.", "d4v1-s1-b": "Jen si píšu s kámoši.", "d4v1-s1-c": "Musím jít, pa." },
    reakce: { "d4v1-s1-b": "Jasně, nebudu tlačit." }
  },
  "d4v1-s2": {
    typ: "chat", od: "Ben", podtitul: "kamarád",
    banner: { icon: "💬", text: "Ben: Ptá se tě na včerejší post." },
    zpravy: ["Koukal jsem na tvůj profil…", "Je tam ta holka z Talent Weeku.", "Postuješ teď s ní?"],
    odpoved: { "d4v1-s2-a": "Ona je jen z Talent Weeku, ty jsi kámoš.", "d4v1-s2-b": "Nech to být a pojď.", "d4v1-s2-c": "Večer dám něco k tomu." },
    reakce: { "d4v1-s2-a": "Jasně." }
  },
  "d4v1-s3": {
    typ: "chat", od: "@mika.v", podtitul: "velké publikum",
    banner: { icon: "💬", text: "@mika.v: Poslal ti zprávu o společném postu." },
    zpravy: ["Tvoje čísla jsou šikovná 👀", "Co kdybychom udělali společný collab post?"],
    odpoved: { "d4v1-s3-a": "Jasně, jdu do toho!", "d4v1-s3-b": "A co z toho máš ty?" },
    reakce: { "d4v1-s3-a": "Dneska v osm. Nezapomeň." }
  },
  "d4v1-s4": {
    typ: "kamera", mist: "skola",
    banner: { icon: "📸", text: "Sparkgram: Dnešní den se blíží ke konci. Co s ním?" },
    hint: "Hodina ve škole, jsi unavený. Klepni na to, co uděláš s telefonem.",
    objekty: [
      { volba: "d4v1-s4-a", emoji: "📊", label: "shrnutí dne v číslech", x: "24%", y: "36%" },
      { volba: "d4v1-s4-b", emoji: "🗑️", label: "smazat naplánovaný post", x: "76%", y: "40%" },
      { volba: "d4v1-s4-c", emoji: "🥱", label: "selfie z učebny", x: "50%", y: "72%" }
    ]
  },
  "d4v1-s5": {
    typ: "kamera", mist: "pokoj",
    banner: { icon: "🌙", text: "Telefon leží na stole. Večer je tichý." },
    hint: "Sedíš v pokoji a koukáš na telefon. Klepni na to, co uděláš.",
    objekty: [
      { volba: "d4v1-s5-a", emoji: "📈", label: "čísla na obrazovce", x: "26%", y: "62%" },
      { volba: "d4v1-s5-b", emoji: "🛏️", label: "postel a budík", x: "74%", y: "70%" },
      { volba: "d4v1-s5-c", emoji: "🌙", label: "story o spaní", x: "50%", y: "34%" }
    ]
  },

  /* ===== Varianta 2 (12) ===== */
  "d4v2-s1": {
    typ: "chat", od: "Máma", podtitul: "máma",
    banner: { icon: "💬", text: "Máma: Čeká na tebe v kuchyni." },
    zpravy: ["Je půl sedmé, čeká na tebe voda v kuchyni 🥛", "Poslední dny se chováš jinak.", "Nejde o to, co děláš, ale jak se na to díváš."],
    odpoved: { "d4v2-s1-a": "Je to Talent Week a je to pro mě moc.", "d4v2-s1-b": "Jen se učím nové věci.", "d4v2-s1-c": "Víš, co jsme dělali z matiky?" },
    reakce: { "d4v2-s1-b": "Jasně, nebudu tlačit." }
  },
  "d4v2-s2": {
    typ: "kamera", mist: "ulice",
    banner: { icon: "📸", text: "Sparkgram: Dnes začíná Talent Week. Ukaž víc." },
    hint: "Chtějí vidět víc z tvého života. Klepni na to, co ukážeš.",
    objekty: [
      { volba: "d4v2-s2-a", emoji: "🚫", label: "dům ukazovat nebudeš", x: "24%", y: "40%" },
      { volba: "d4v2-s2-b", emoji: "🏠", label: "vchod do domu", x: "76%", y: "40%" },
      { volba: "d4v2-s2-c", emoji: "🚪", label: "jen detail dveří", x: "50%", y: "74%" }
    ]
  },
  "d4v2-s3": {
    typ: "chat", od: "@mika.v", podtitul: "velké publikum",
    banner: { icon: "💬", text: "@mika.v: Přímá otázka na tvůj pokoj." },
    zpravy: ["Ahoj! Jak vlastně vypadá tvůj pokoj? 🙂", "Není to lajk ani sledování, jen se ptám."],
    odpoved: { "d4v2-s3-b": "Žádný pokoj nemám.", "d4v2-s3-c": "No, je tady." },
    reakce: {}
  },
  "d4v2-s4": {
    typ: "chat", od: "Ben", podtitul: "kamarád",
    banner: { icon: "💬", text: "Ben: Chce se s tebou bavit o tvém profilu." },
    zpravy: ["Koukni na svůj profil. Je příliš dokonalý.", "Postni něco lidského.", "Třeba nás dva."],
    odpoved: { "d4v2-s4-a": "Dobře, večer dáme selfie.", "d4v2-s4-b": "Musím si to promyslet.", "d4v2-s4-c": "Ne, víc ukazovat nechci." },
    reakce: { "d4v2-s4-c": "Jasně, je to na tobě." }
  },
  "d4v2-s5": {
    typ: "kamera", mist: "vecer",
    banner: { icon: "🌙", text: "Večer. Dneska už několikrát zaznělo „ne“." },
    hint: "Sedíš v pokoji a přemýšlíš, jak den zakončit. Klepni na to, co uděláš.",
    objekty: [
      { volba: "d4v2-s5-a", emoji: "💭", label: "příspěvek o hranicích", x: "24%", y: "40%" },
      { volba: "d4v2-s5-b", emoji: "🔌", label: "telefon na nabíječce", x: "76%", y: "66%" },
      { volba: "d4v2-s5-c", emoji: "🛏️", label: "postel na spaní", x: "46%", y: "74%" }
    ]
  },

  /* ===== Varianta 3 (13) ===== */
  "d4v3-s1": {
    typ: "kamera", mist: "pokoj",
    banner: { icon: "📸", text: "Talent Week: Dnes je první oficiální post." },
    hint: "Stojíš před zrcadlem s telefonem. Klepni na to, co uděláš.",
    objekty: [
      { volba: "d4v3-s1-a", emoji: "📸", label: "fotka z pokoje", x: "24%", y: "40%" },
      { volba: "d4v3-s1-b", emoji: "✍️", label: "jen text bez fotky", x: "76%", y: "44%" },
      { volba: "d4v3-s1-c", emoji: "💬", label: "komentáře pod starým postem", x: "50%", y: "74%" }
    ]
  },
  "d4v3-s2": {
    typ: "kamera", mist: "skola",
    banner: { icon: "💬", text: "Sparkgram: Pod tvojí fotkou ze dvora jsou nové komentáře." },
    hint: "V hodině ti zahučí telefon. Klepni na to, co uděláš.",
    objekty: [
      { volba: "d4v3-s2-a", emoji: "🏫", label: "selfie před školní bránou", x: "24%", y: "38%" },
      { volba: "d4v3-s2-b", emoji: "🎒", label: "telefon na dno tašky", x: "76%", y: "66%" },
      { volba: "d4v3-s2-c", emoji: "🎤", label: "video s veršem na dvoře", x: "72%", y: "34%" }
    ]
  },
  "d4v3-s3": {
    typ: "chat", od: "@mika.v", podtitul: "velké publikum",
    banner: { icon: "💬", text: "@mika.v: Nabízí ti společný collab." },
    zpravy: ["Udělejme společný collab na Talent Weeku 🔥", "Dělám to jen pro tebe, s nováčky nikdy.", "Tak co?"],
    odpoved: { "d4v3-s3-a": "Jasně, jdu do toho!", "d4v3-s3-b": "A co z toho máš ty?", "d4v3-s3-c": "Díky, ale ne." },
    reakce: { "d4v3-s3-c": "Jako chceš." }
  },
  "d4v3-s4": {
    typ: "kamera", mist: "ulice",
    banner: { icon: "💬", text: "Ben: Chce s tebou mluvit o jedné fotce." },
    hint: "Jdeš s Benem domů. Klepni na to, co uděláš s fotkou.",
    objekty: [
      { volba: "d4v3-s4-a", emoji: "🗑️", label: "tlačítko Smazat", x: "24%", y: "42%" },
      { volba: "d4v3-s4-b", emoji: "🖼️", label: "fotka zůstane na profilu", x: "76%", y: "46%" },
      { volba: "d4v3-s4-c", emoji: "💬", label: "text, že nejsi jen meme", x: "50%", y: "76%" }
    ]
  },
  "d4v3-s5": {
    typ: "chat", od: "Máma", podtitul: "máma",
    banner: { icon: "💬", text: "Máma: Čeká na tebe u dveří." },
    zpravy: ["Je šest večer a dnes bylo postů hodně 🥛", "Mám pravdu, že jsi byl dnes pořád na telefonu?"],
    odpoved: { "d4v3-s5-a": "Máš pravdu, mami.", "d4v3-s5-b": "Jen jsem postoval snídani.", "d4v3-s5-c": "Půjdu do pokoje." },
    reakce: { "d4v3-s5-b": "Jasně, nebudu tlačit." }
  },

  /* ===== Varianta 4 (14) ===== */
  "d4v4-s1": {
    typ: "kamera", mist: "park",
    banner: { icon: "📸", text: "Sparkgram: Dnes je první den Talent Weeku." },
    hint: "Otevřeš kameru, zavřeš ji a otevřeš znovu. Klepni na to, co uděláš.",
    objekty: [
      { volba: "d4v4-s1-a", emoji: "🌳", label: "fotka lavičky v parku", x: "26%", y: "40%" },
      { volba: "d4v4-s1-b", emoji: "🗑️", label: "smazat koncept postu", x: "74%", y: "44%" },
      { volba: "d4v4-s1-c", emoji: "📴", label: "vypnutý telefon", x: "50%", y: "74%" }
    ]
  },
  "d4v4-s2": {
    typ: "chat", od: "@mika.v", podtitul: "sleduje tě od druhého dne",
    banner: { icon: "💬", text: "@mika.v: Poslal ti konkrétní otázku." },
    zpravy: ["Ahoj! Proč postuješ tak málo? 🤔"],
    odpoved: { "d4v4-s2-a": "Nevím, ale ticho mi sluší.", "d4v4-s2-c": "Postuju přesně tolik, kolik chci." },
    reakce: { "d4v4-s2-a": "Ticho ti sluší." }
  },
  "d4v4-s3": {
    typ: "chat", od: "Ben", podtitul: "kamarád",
    banner: { icon: "💬", text: "Ben: Jde s tebou domů a něco ti říká." },
    zpravy: ["Postuješ tak málo, že to skoro vypadá na konec.", "Možná to prostě není pro tebe."],
    odpoved: { "d4v4-s3-a": "Možná máš pravdu.", "d4v4-s3-b": "Jdu v tom, jen pomalu." },
    reakce: { "d4v4-s3-b": "To pomalé je na tobě nejvíc." }
  },
  "d4v4-s4": {
    typ: "chat", od: "Máma", podtitul: "máma",
    banner: { icon: "💬", text: "Máma: Čeká na tebe u dveří." },
    zpravy: ["Je šest večer, jsi doma 🥛", "Dneska vypadáš úplně klidně.", "Co se děje?"],
    odpoved: { "d4v4-s4-a": "Je to Talent Week, postuju málo.", "d4v4-s4-b": "Mám klidný týden.", "d4v4-s4-c": "Půjdu do pokoje." },
    reakce: { "d4v4-s4-b": "Jasně, nebudu tlačit." }
  },
  "d4v4-s5": {
    typ: "kamera", mist: "vecer",
    banner: { icon: "🌙", text: "Večer v pokoji. Profil je klidný." },
    hint: "Přemýšlíš, jak dnešek zakončit. Klepni na to, co uděláš.",
    objekty: [
      { volba: "d4v4-s5-a", emoji: "🌙", label: "post „Klidný den“", x: "24%", y: "38%" },
      { volba: "d4v4-s5-b", emoji: "🔌", label: "telefon na nabíječku", x: "76%", y: "60%" },
      { volba: "d4v4-s5-c", emoji: "🛏️", label: "postel a budík", x: "46%", y: "76%" }
    ]
  }
});
