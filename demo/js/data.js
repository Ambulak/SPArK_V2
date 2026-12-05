/* ============================================================
   Vlogger Go Life — demo
   Obsah: GEORGE, ZAVER, ROUTING a DNY (scény, volby, komentáře).
   Původní autor: člen 1. Aktuální péče dle TEAM_TASKS.md: člen 3 —
   „Herní logika a krátký příběh“. Kontrakty měnit jen po domluvě
   s členem 4 (integrátorem).

   STRUKTURA:
   - window.DNY = { <internalID>: denObjekt }
       denObjekt = { id, den (zobrazené číslo), nazev?, sceny: [...] }
   - window.ROUTING.poDni[denID] = (stav) => dalšíDenID | undefined
   - window.GEORGE, window.ZAVER — globální configy
   - window.POMOCNA — index voleb (stopa per den) pro routing a finále

   MAPA INTERNÍCH ID (jak je vidí engine/routing):
     1     = Den 1 „První krok" (společný)
     2–5   = Den 2:  2=Zrcadlo(v3) · 3=Ticho(v4) · 4=Horečka(v1) · 5=Rámec(v2)
     6–9   = Den 3 „Sedm minut slávy": 6=hvězda(v1) · 7=Rámec(v2) ·
             8=Zrcadlo(v3) · 9=Ticho(v4)
     10    = FINÁLE „Stopa“ — fallback den, který funguje s aktuálním
             enginem (scény čtou stav: timeline, footprint, epilog).
   POZOR: stav.den drží INTERNÍ ID dne, ne zobrazené číslo! Engine volá
   zacitDen(denId) → stav.den = denId, dataDne() = DNY[stav.den] a routing
   jako ROUTING.poDni[stav.den]. Zobrazené číslo dne je denObjekt.den;
   POMOCNA.stopaIndex je též klíčovaný interním ID — vědomě konzistentní.

   KONTRAKT PRO ČLENA 4 (integrátor) — finální overlay „Stopa“:
     Teď: po dni 3 vrací ROUTING 10 → engine dohraje DNY[10] (fallback).
     Člen 4 může po dni 3 místo toho zobrazit overlay z
     window.ZAVER.finale — { cas, kroky[6] ({jmeno} nahradit za stav.jmeno),
     epilogy[4] (první s platným podminka(stav); prahy číst z
     finale.prahStopa / finale.prahFanousci — jeden zdroj pravdy),
     endKarta { logo, text } }.
     Pak stačí v ROUTING.poDni[6..9] vrátit "zaver" místo 10 — ale jen
     spolu s enginem, který "zaver" umí: DNY["zaver"] neexistuje a bez
     úpravy enginu zmizí tlačítko dalšího dne. Změna kontraktu = domluva
     před merge.

   ROUTING (demo) — matice 2×2 (fanoušci × stopa); ověřeno vyčerpávající
   simulací všech 136 359 her (člen 3):
   - po dni 1 (přírůstek stopy = stav.stopa, stopaZacatekDne = 0):
       stopa ≥ 2 × fanoušci ≥ 15 → 4 „Horečka“  (video po pokoji)
       stopa ≥ 2 × fanoušci < 15 → 2 „Zrcadlo“  (story s geolokací)
       stopa < 2 × fanoušci ≥ 15 → 5 „Rámec“    (selfí + odpověď)
       stopa < 2 × fanoušci < 15 → 3 „Ticho“    (setup · selfí + ignorovat)
   - po dni 2 (denní stopa = POMOCNA.denniStopa — součet stop vybraných
     voleb DNE, ne maximum jako u dne 1):
       denní stopa ≥ 2 × fanoušci ≥ 35 → 6 „hvězda“
       denní stopa ≥ 2 × fanoušci < 35 → 8 „Zrcadlo“
       denní stopa < 2 × fanoušci ≥ 35 → 7 „Rámec“
       denní stopa < 2 × fanoušci < 35 → 9 „Ticho“
     Z větví dne 2: Horečka→{6,7,9} · Zrcadlo→{8,9} · Rámec→{6,8,9} ·
     Ticho→{6,7,8,9} → všech 4 verzí dne 3 dosažitelných.
   - po dni 3: 6–9 → 10 (finále); po dni 10 undefined → obrazovka restartu.
   - epilogy (na konci dne 3; kumulativní stopa × sledující):
       < 5 × ≥ 40 → „Zlatý úsvit“ · ≥ 5 × ≥ 40 → „Zrcadlo“
       < 5 × < 40 → „Tichý proud“ · ≥ 5 × < 40 → „Stále tam“
     — všech 4 dosažitelných. Max 165 sledujících; všech 6 milníků
     George (10–150) dosažitelných — dny transakcí v GEORGE.udalosti
     odpovídají simulaci.

   FORMÁT SCÉNNY (čte js/engine.js):
   {
     id, cas, nazev, ukol,
     text: string | (stav) => string,   // stav = { jmeno, sledujici, stopa, footprint[], volby[] }
     volby: [{
       id, text, popis,
       sledujici,                        // delta sledujících (lze záporné)
       laiky,                            // lajky u příspěvku ve Sparkgramu
       stopa,                            // přírůstek digitální stopy (demo škála 0–2)
       footprint: null | { typ, popis }, // položka digitální stopy
       vysledek,                         // 1 věta story následku
       komentar: [{ uzivatel, text }],   // krátké komentáře
       post: { emoji, caption }          // příspěvek pro Sparkgram (nepovinné)
     }]
   }
   Texty drž krátké: max 1–2 věty na repliku.
   POZOR: engine vkládá vysledek / popis / text volby / komentar / post
   přes textContent — tohle jsou PLAIN STRINGY, bez šablon. Jména
   hráče proto do nich nepatří (používej „ty/tvůj“); šablony (stav) =>
   umí jen scena.text. Čísla ve scénách ber ze stavu
   (${stav.sledujici}), nehardcoduj — větve mění počet sledujících.
   ============================================================ */

// ---------- GEORGE: peníze se zobrazují jen v aplikaci George ----------
/* Příjmy:
   1) PROVIZE Z PŘÍSPĚVKŮ — engine je počítá automaticky: 1 Kč za každých
      10 lajků příspěvku (Math.floor(laiky/10), minimum 0). Neupravuje se.
   2) MILNÍKY — jednorázové odměny za počty sledujících (udalosti níže).
   Kdykoli přijde platba, engine rozsvítí badge na George + toast. */
window.GEORGE = {
  pocatecniZustatek: 50,
  castkaZaLajky: 10,   // tolik lajků = 1 Kč provize
  transakce: [
    { popis: "Bonus při registraci", castka: 50, den: "Den 1" }
  ],
  // engine se zeptá po každé volbě: vznikly nějaké další transakce?
  // „den“ u milníku = rozsah dnů, kdy ho realně lze dosáhnout
  // (ověřeno vyčerpávající simulací všech her — viz hlavička souboru)
  udalosti: [
    {
      // 10 sledujících — první malý sponzor (jednorázově)
      podminka: (stav) => stav.sledujici >= 10 && !stav._sponzor10,
      transakce: [{ popis: "První sponzor: Levandule o.s.", castka: 200, den: "Den 1–2" }],
      oznac: "_sponzor10"
    },
    {
      // 25 sledujících — první kampaň
      podminka: (stav) => stav.sledujici >= 25 && !stav._sponzor25,
      transakce: [{ popis: "Kampaň: Kavárna U Robína", castka: 350, den: "Den 1–3" }],
      oznac: "_sponzor25"
    },
    {
      // 50 sledujících — agentura
      podminka: (stav) => stav.sledujici >= 50 && !stav._sponzor50,
      transakce: [{ popis: "Milestone 50: agentura Spark&Co", castka: 500, den: "Den 2–3" }],
      oznac: "_sponzor50"
    },
    {
      // 75 sledujících — poplatek za účast ve Talent Weeku
      podminka: (stav) => stav.sledujici >= 75 && !stav._sponzor75,
      transakce: [{ popis: "Talent Week: odměna za účast", castka: 600, den: "Den 2–3" }],
      oznac: "_sponzor75"
    },
    {
      // 100 sledujících — velký partner (v demu dosažitelné až od dne 3)
      podminka: (stav) => stav.sledujici >= 100 && !stav._sponzor100,
      transakce: [{ popis: "Milestone 100: velký partner", castka: 1000, den: "Den 3" }],
      oznac: "_sponzor100"
    },
    {
      // 150 sledujících — velká značka
      podminka: (stav) => stav.sledujici >= 150 && !stav._sponzor150,
      transakce: [{ popis: "Milestone 150: velká značka", castka: 1200, den: "Den 3" }],
      oznac: "_sponzor150"
    }
  ]
};

// ---------- ZÁVĚR DNÍ ----------
window.ZAVER = {
  stopaCista: "Žádné osobní detaily — čistá stopa.",
  georgeRadek: (stav) => `V George: ${stav.georgeZustatek} Kč`,
  dalsiDen: "SPArK — tvoje stopa zůstává. Tvoje cesta pokračuje. Děkujeme, že sis zahrál demo!",
  // KONTRAKT PRO ČLENA 4 (integrátor): finální overlay „Stopa“ po dni 3.
  // Fallback (DNY[10]) už funguje s dnešním enginem; tento config je
  // pro verzi s vlastním overlay (scroll timeline → odhalení stopy →
  // epilog → end karta). {jmeno} v krocích nechá engine nahradit;
  // prahy epilogů se čtou odsud (prahStopa / prahFanousci).
  finale: {
    cas: "21:47",
    prahFanousci: 40,
    prahStopa: 5,          // kumulativní stopa za 3 dny (demo; plná hra: 50)
    kroky: [
      "V pokoji je skoro tma. Jen modré světlo z displeje telefonu. 21:47.",
      "Palcem pomalu scrolleješ profil nahoru. Tři dny. Ben, @mika.v, setup, okno, selfí… Všechno tam je.",
      "Dojdeš úplně nahoru. K tomu prvnímu příspěvku. Malému, trochu trapnému postu z prvního rána. Pořád tam je. Nikam nezmizel.",
      "Na obrazovce se objeví zpráva: „Tvoje cesta nekončí tady, {jmeno}. Všechno, co jsi do sítě pustil, tam zůstává. Tohle je tvoje digitální stopa – tři dny, každé rozhodnutí, každý klik. Nic z toho už nezmizí.“",
      "V pokoji je najednou ještě ticho. Každý krok, každá chyba, každé „ano“ i každé „ne“ — vše zapsané jako do kamene.",
      "„Co z toho vlastně zbyde?“ Pomalu odložíš telefon na noční stolek. To už musíš zjistit sám."
    ],
    epilogy: [
      {
        id: "zlaty-usvit",
        nadpis: "Zlatý úsvit",
        podminka: (s) => window.POMOCNA.kumulativniStopa(s) < window.ZAVER.finale.prahStopa && s.sledujici >= window.ZAVER.finale.prahFanousci,
        text: "Lidé tě znají, tvůj profil hřímí, ale ty jsi si nechal kousek sebe jen pro sebe. Nikdo neví, kde přesně bydlíš, do jaké školy chodíš nebo jak vypadá tvůj pokoj. Podíváš se na svou stopu a lehce se usměješ. Tohle jsi byl ty. A tohle jsi chtěl, aby svět viděl."
      },
      {
        id: "zrcadlo-epilog",
        nadpis: "Zrcadlo",
        podminka: (s) => window.POMOCNA.kumulativniStopa(s) >= window.ZAVER.finale.prahStopa && s.sledujici >= window.ZAVER.finale.prahFanousci,
        text: "Jsi slavný, ale cena byla vysoká. Tvoje stopa je obrovská – dům, škola, rodina, každý detail tvého života je někde venku. Podíváš se na profil a zavřeš oči. Věděl jsi o tom celou dobu. Jen jsi doufal, že to nikomu tak moc nevadí."
      },
      {
        id: "tichy-proud",
        nadpis: "Tichý proud",
        podminka: (s) => window.POMOCNA.kumulativniStopa(s) < window.ZAVER.finale.prahStopa && s.sledujici < window.ZAVER.finale.prahFanousci,
        text: "Žádné tisíce sledujících, žádný velký hluk. Jen pár story, pár fotek pro ty nejbližší. Podíváš se na svůj profil, klidně ho zavřeš a odložíš telefon. Tohle ti stačí. Tvoje tajemství jsou v bezpečí."
      },
      {
        id: "stale-tam",
        nadpis: "Stále tam",
        podminka: (s) => window.POMOCNA.kumulativniStopa(s) >= window.ZAVER.finale.prahStopa && s.sledujici < window.ZAVER.finale.prahFanousci,
        text: "Sleduje tě jen pár lidí, ale tvoje stopa je hluboká. Dům, škola, Ben, maminka… všechno je tam, vyložené na očích. Podíváš se na to a povzdechneš si. I když tě nikdo nesleduje, ty jsi v síti zanechal všechno."
      }
    ],
    endKarta: { logo: "SPArK", text: "Tvoje stopa zůstává. Tvoje cesta pokračuje." }
  }
};

// ---------- ZPRÁVY (aplikace Zprávy v telefonu) ----------
/* Každá zpráva se ukáže, když platí její podminka(stav).
   Engine hlídá nepřečtené (badge) a nové zprávy (toast).
   Stav "_zpravyPrectene" vede engine v stavu hry. */
window.ZPRAVY = [
  { id: "z-ben-uvod", od: "Ben",
    podminka: (s) => s.posty.length === 0,
    text: "Ahoj! Zakládáš ten profil? Já jsem svůj založil… mentálně." },
  { id: "z-ben-post", od: "Ben",
    podminka: (s) => s.posty.length >= 1 && s.posty.length < 3,
    text: "Ten první post! Má hezká čísla. Držím palce. 💪" },
  { id: "z-ben-rostes", od: "Ben",
    podminka: (s) => s.sledujici >= 15,
    text: "Hele, ty už máš víc sledujících než já. To je vážně něco." },
  { id: "z-ben-stopa", od: "Ben",
    podminka: (s) => s.stopa >= 2,
    text: "Jsi si jistý, že jsi to chtěl ukázat? Ptám se, protože ti rozumím." },
  { id: "z-ben-cisla", od: "Ben",
    podminka: (s) => s.den !== 1 && s.sledujici >= 30,
    text: "Dnešní čísla? Rostou. Máš z toho dobrý pocit, že?" },
  { id: "z-mika-velky", od: "@mika.v",
    podminka: (s) => s.den !== 1 && s.sledujici >= 10,
    text: "Zajímavý profil. Sleduju ho už dlouho." },
  { id: "z-mika-tychy", od: "@mika.v",
    podminka: (s) => s.den !== 1 && s.sledujici < 10,
    text: "Tichý profil. To je vzácné." },
  { id: "z-studio", od: "@studio.sedm",
    podminka: (s) => s.sledujici >= 25,
    text: "Líbí se nám tvůj obsah. Až budeš chtít víc — ozvi se." },
  { id: "z-levandule", od: "Levandule o.s.",
    podminka: (s) => !!s._sponzor10,
    text: "Děkujeme za spolupráci! Ať se daří. 🌿" },

  // --- Den 3 („Sedm minut slávy") ---
  { id: "z-ben-d3", od: "Ben",
    podminka: (s) => s.den >= 6 && s.den <= 9,
    text: "Dnes je to velké. Talent Week. Neboj se. 💪" },
  { id: "z-ben-d3-vecer", od: "Ben",
    podminka: (s) => s.den >= 6 && s.den <= 9,
    text: "Ať se dnes stane cokoliv — večeře u mě. Bez stopy. 🍝" },
  { id: "z-mika-posledni", od: "@mika.v",
    podminka: (s) => s.den >= 6 && s.den <= 9,
    text: "Poslední zpráva. Mířím pryč. Síť není to, co vypadá. Mějte se. 🌫️" },
  { id: "z-mika-smazany", od: "Upozornění",
    podminka: (s) => s.den >= 6 && s.volby.length >= 9,
    text: "Účet @mika.v už neexistuje. Zůstala po něm prázdna a ticho." },
  { id: "z-troll-d3", od: "troll_kringe",
    podminka: (s) => s.den >= 6 && s.den <= 9,
    text: "cringe king se drží nahoře. Díky za obsah. 🤡" },
  { id: "z-studio-d3", od: "@studio.sedm",
    podminka: (s) => s.den >= 6 && s.den <= 9 && s.sledujici >= 50,
    text: "Viděla jsem tvoje čísla. Nápověda pořád platí. ✨" },

  // --- podmíněné zprávy podle digitální stopy / fanoušků / dne ---
  // (dosežitelnost ověřena simulací: footprint ≥ 4 ∈ max 8; ≥ 80 a ≥ 100
  //  sledujících jen na cestách s vysokými čísly — záměrně vzácné)
  { id: "z-ben-hranice", od: "Ben",
    podminka: (s) => s.footprint.length >= 4,
    text: "Počítám tvoje stopy… je jich hodně. Jsou hranice, které sis dal, ještě v pořádku?" },
  { id: "z-troll-cisla", od: "troll_kringe",
    podminka: (s) => s.sledujici >= 80,
    text: "Takhle moc sledujících? Cringe úroveň roste. 🤡" },
  { id: "z-studio-kampan", od: "@studio.sedm",
    podminka: (s) => s.sledujici >= 100,
    text: "Sto sledujících — to je náš level. Kampaň přes víkend, zájem? ✨" },
  { id: "z-levandule-d3", od: "Levandule o.s.",
    podminka: (s) => s.den >= 6 && s.den <= 9,
    text: "Talent Week? Držíme palce — a hlavně: zůstaň sám sebou. 🌿" }
];

// ---------- HUDBA (playlist v aplikaci Hudba) ----------
window.HUDBA = [
  { id: "h1", title: "Ranní káva", autor: "Lo-Fi Spark", doba: "2:14", emoji: "☕" },
  { id: "h2", title: "Setup tone", autor: "Bedroom Beats", doba: "3:02", emoji: "🎧" },
  { id: "h3", title: "Dvojka do školy", autor: "MC Benefit", doba: "2:41", emoji: "🎤" },
  { id: "h4", title: "Horečka", autor: "DJ Stopa", doba: "3:33", emoji: "🔥" },
  { id: "h5", title: "Ticho", autor: "Ambient Club", doba: "4:05", emoji: "🌙" },
  { id: "h6", title: "Rámec", autor: "Frame & Co.", doba: "2:58", emoji: "🖼️" }
];

// ---------- MINIGRA „Lajky déšť" (aplikace Hry) ----------
/* Srdíčka létají zdola nahoru — hráč je klepe/unere, než zmizí.
   15 sekund, skóre = chytená srdíčka.
   Odměna: +1 sledující za MINIGRA.odmenaNaBod bodů, max MINIGRA.maxOdmena
   (cap drží odměnu malou, ať mini-hra hráče nepřehazuje přes prahy
   routingu; den 1 je ošetřený — selfí + ignorovat = 11, +3 = 14 < 15.
   U krajních hran dne 2→3 může max odměna přehodit verzi dne — vždy
   ale jde o jinou platnou verzi, hra se nerozbití.) */
window.MINIGRA = {
  nazev: "Lajky déšť",
  popis: "Srdíčka létají nahoru — chyť je, než zmizí!",
  trvaSekund: 15,
  odmenaNaBod: 40,
  maxOdmena: 3
};

// ---------- ROUTING ----------
/* Plná hra (příběh/přehled.txt): FANOUŠCI ≥ 40 × přírůstek stopy BĚHEM
   DNE ≥ 10 → 4 verze každého dne (v1–v4).
   Demo má škálu stopy 0–2 a nižší čísla, prahy jsou přizpůsobené:
     velká stopa      = přírůstek stopy >= 2 (odhalující obsah)
     velká popularita = sledující >= 15
   Matic 2×2 po dni 1 (interní ID dnů):
     velká stopa + velká popularita → 4 „Horečka"  (v1 — hvězda)
     velká stopa + malá popularita  → 2 „Zrcadlo"  (v3 — postuje hodně, nikdo nesleduje)
     malá stopa  + velká popularita → 5 „Rámec"    (v2 — populární, ale hlídá hranice)
     malá stopa  + malá popularita  → 3 „Ticho"    (v4 — minimum obojího)
   Cesty dnem 1 (max zisky + večerní+bonus):
     video-okno 24+2=26 → Horečka · selfi 14+2=16 → Rámec
     geotag 3+2=5 (stopa 2) → Zrcadlo · setup 3+2=5 → Ticho */
const PRAH_STOPA_DEMO = 2;
const PRAH_FANOUSCI_DEMO = 15;
// Den 3: stejná 2×2 matice, jen práh fanoušků 35 (větev „hvězda" končí
// dne 2~26–96 sledujících, ostatní ~5–46) a přírůstek stopy POČÍTANÝ
// BĚHEM DNE 2 (součet přes POMOCNA.denniStopa — stav.stopa je
// postupné maximum, po dni 1 by přírůstek byl vždy 0).
const PRAH_FANOUSCI_D3 = 35;
const PRAH_STOPA_DNE_D3 = 2;

window.ROUTING = {
  prahStopa: PRAH_STOPA_DEMO,
  prahFanousci: PRAH_FANOUSCI_DEMO,
  prahStopaDne: PRAH_STOPA_DNE_D3,
  prahFanousciD3: PRAH_FANOUSCI_D3,
  // vybere verzi dne 3 podle fanoušků × dnešní stopy
  verzeDne3: (stav) => {
    const velkaStopa = window.POMOCNA.denniStopa(stav) >= PRAH_STOPA_DNE_D3;
    const velciFanousci = stav.sledujici >= PRAH_FANOUSCI_D3;
    if (velkaStopa) return velciFanousci ? 6 : 8;
    return velciFanousci ? 7 : 9;
  },
  poDni: {
    // po dni 1 → 4 verze dne 2
    1: (stav) => {
      const velkaStopa = stav.stopa - stav.stopaZacatekDne >= PRAH_STOPA_DEMO;
      const velciFanousci = stav.sledujici >= PRAH_FANOUSCI_DEMO;
      if (velkaStopa) return velciFanousci ? 4 : 2;
      return velciFanousci ? 5 : 3;
    },
    // po dni 2 → 4 verze dne 3 („Sedm minut slávy")
    2: (stav) => window.ROUTING.verzeDne3(stav),
    3: (stav) => window.ROUTING.verzeDne3(stav),
    4: (stav) => window.ROUTING.verzeDne3(stav),
    5: (stav) => window.ROUTING.verzeDne3(stav),
    // po dni 3 → finále „Stopa“ (DNY[10]; viz kontrakt v hlavičce —
    // člen 4 po napojení overlay může vrátit "zaver")
    6: () => 10,
    7: () => 10,
    8: () => 10,
    9: () => 10
  }
};

// ============================================================
window.DNY = {

  // ----------------------------------------------------------
  // DEN 1 — „První krok" (společný úvodní den dema)
  // ----------------------------------------------------------
  1: {
    id: 1,
    den: 1,
    nazev: "První krok",
    // Den 1 převzat z kolegovy verze (mobil_spark2 · PHONE_DEMO): 7 momentů dne
    // převedeno do formátu scén. fame/50 → sledující; stopa 0–20 → 0–2.
    sceny: [
      {
        id: "d1-prvni-post",
        cas: "7:05",
        nazev: "První příspěvek",
        ukol: "Zveřejni první příspěvek",
        text: "Ráno, 7:05. Ležíš v posteli a telefon svítí. Co bude tvůj první příspěvek?",
        volby: [
          {
            id: "d1-rutina",
            text: "Video: moje ranní rutina",
            sledujici: 8, laiky: 56, stopa: 2,
            footprint: { typ: "pokoj", popis: "Ukázal jsi svůj pokoj a ranní rutinu." },
            vysledek: "Video se chytá. Někdo píše, že ranní rutina jako CEO je k popukání.",
            komentar: [{ uzivatel: "nina_k", text: "Ranní rutina jako CEO? 😂" }],
            post: { emoji: "📹", caption: "Ranní rutina jako CEO 😎" }
          },
          {
            id: "d1-micka",
            text: "Vtipné kočičí video",
            sledujici: 6, laiky: 48, stopa: 0,
            footprint: null,
            vysledek: "Kočky fungují vždycky. Líbí se to úplně všem.",
            komentar: [{ uzivatel: "ben_h", text: "Kočka je nejlepší obsah na světě. 😹" }],
            post: { emoji: "🐱", caption: "Šéfův den 😹" }
          },
          {
            id: "d1-koupelna",
            text: "„Pojď se mnou“ z koupelny",
            sledujici: 7, laiky: 49, stopa: 1,
            footprint: { typ: "dům", popis: "V pozadí videa byl vidět tvůj domov." },
            vysledek: "Outfit sklidil pochvalu. Pozadí máš zajímavé, píše někdo.",
            komentar: [{ uzivatel: "lucka_f", text: "Outfit 10/10! 🚿" }],
            post: { emoji: "🚿", caption: "Pojď se mnou 🚿" }
          },
          {
            id: "d1-text",
            text: "Text o tvém snu",
            sledujici: 3, laiky: 18, stopa: 0,
            footprint: null,
            vysledek: "Upřímné, ale algoritmus má radši video. Pár lidí ti přesto fandí.",
            komentar: [{ uzivatel: "ben_h", text: "Respekt. 💪" }],
            post: { emoji: "📓", caption: "Jednou budu tvůrce. Dneska jsem udělal první krok. 💪" }
          }
        ]
      },
      {
        id: "d1-profilovka",
        cas: "7:30",
        nazev: "Profilová fotka",
        ukol: "Vyber profilovku",
        text: "Stojíš u zrcadla. Nová profilovka je polovina úspěchu. Co z tebe bude vidět?",
        volby: [
          {
            id: "d1-zrcadlo",
            text: "Selfie v zrcadle v ložnici",
            sledujici: 6, laiky: 42, stopa: 2,
            footprint: { typ: "pokoj", popis: "Na profilovce byla vidět tvoje ložnice." },
            vysledek: "Nový look? 🔥 Lidé píšou, že se jim líbí celý pokoj.",
            komentar: [{ uzivatel: "nina_k", text: "Nový look? 🔥" }],
            post: { emoji: "🧑🏻", caption: "Nový look 🔥" }
          },
          {
            id: "d1-mazlicek",
            text: "Fotka s mazlíčkem",
            sledujici: 7, laiky: 49, stopa: 0,
            footprint: null,
            vysledek: "Nejlepší profilovka na celém Sparkgramu. 🐕",
            komentar: [{ uzivatel: "lucka_f", text: "Awww, ten pejsek! 🐶" }],
            post: { emoji: "🐶", caption: "S mazlíčkem 🐕" }
          },
          {
            id: "d1-oblicej",
            text: "Detail obličeje, bez pozadí",
            sledujici: 5, laiky: 30, stopa: 0,
            footprint: null,
            vysledek: "Čistá a jednoduchá. 👌",
            komentar: [{ uzivatel: "ben_h", text: "Čistý profil. 👌" }],
            post: { emoji: "🤳", caption: "Bez pozadí" }
          },
          {
            id: "d1-ekran",
            text: "Screenshot obrazovky s efektem",
            sledujici: 9, laiky: 63, stopa: 2,
            footprint: { typ: "jméno", popis: "Na snímku obrazovky byla vidět soukromá zpráva." },
            vysledek: "Vypadá to dobře. Jenom někdo píše: „Počkej, to je zpráva na té screenshotce?“ 😳",
            komentar: [{ uzivatel: "tom_r", text: "Počkej… to je zpráva na té screenshotce? 😳" }],
            post: { emoji: "📱", caption: "Stylizovaný pohled" }
          }
        ]
      },
      {
        id: "d1-fanousek",
        cas: "12:30",
        nazev: "První komentář",
        ukol: "Odpověz na komentář",
        text: "Někdo ti napsal skutečný komentář: „Tohle jsi ty? To je skvělý, držím palce!“ Jak odpovíš?",
        volby: [
          {
            id: "d1-vtipna",
            text: "Dlouhá vtipná odpověď",
            sledujici: 2, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Odpověď ho nadchla. Strávil jsi s ní deset minut, ale stálo to za to.",
            komentar: [], post: null
          },
          {
            id: "d1-lajk",
            text: "Jen srdíčko, bez textu",
            sledujici: 1, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Stručně a jasně. Možná mu to bude málo.",
            komentar: [], post: null
          },
          {
            id: "d1-otazka",
            text: "Odpověď s otázkou",
            sledujici: 4, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Rozjela se konverzace. Takové komentáře se na Sparkgramu cení.",
            komentar: [], post: null
          },
          {
            id: "d1-ignor",
            text: "Ignorovat, je mi to trapné",
            sledujici: -1, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Komentář zůstal bez odpovědi. Někdo si toho všimne.",
            komentar: [], post: null
          }
        ]
      },
      {
        id: "d1-kavarna",
        cas: "14:00",
        nazev: "Story z kavárny",
        ukol: "Pošli story",
        text: "Sedíš v oblíbené kavárně. Story s kafem u okna je hotová a prst visí nad tlačítkem. Jak ji pošleš?",
        volby: [
          {
            id: "d1-tag",
            text: "Označit místo",
            sledujici: 7, laiky: 35, stopa: 1,
            footprint: { typ: "poloha", popis: "Označil jsi kavárnu, ve které sedíš." },
            vysledek: "Krásné místo! Kde to je? 😍 ptají se lidé.",
            komentar: [{ uzivatel: "nina_k", text: "Krásné místo! Kde to je?? 😍" }],
            post: { emoji: "☕", caption: "Kafe u okna" }
          },
          {
            id: "d1-beztagu",
            text: "Bez označení, jen kafe",
            sledujici: 4, laiky: 20, stopa: 0, footprint: null,
            vysledek: "Story letí. Klidná, bez souřadnic.",
            komentar: [], post: { emoji: "☕", caption: "Kafe u okna" }
          },
          {
            id: "d1-blazeni",
            text: "Rozmazat okno",
            sledujici: 5, laiky: 25, stopa: 0, footprint: null,
            vysledek: "Hezká atmosféra! ☕ Aspoň se nepozná, kde přesně jsi.",
            komentar: [], post: { emoji: "🌫️", caption: "Atmosféra ☕" }
          },
          {
            id: "d1-smazat",
            text: "Smazat story",
            sledujici: -1, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Smazáno. Dneska to prostě není tvůj den.",
            komentar: [], post: null
          }
        ]
      },
      {
        id: "d1-ben",
        cas: "14:05",
        nazev: "Ben na lavičce",
        ukol: "Rozhodni o fotce",
        text: "Ben sedí vedle tebe na lavičce a nic netuší. Je na fotce. Co s ním uděláš?",
        volby: [
          {
            id: "d1-tagrovnou",
            text: "Označit ho rovnou",
            sledujici: 6, laiky: 30, stopa: 1,
            footprint: { typ: "kamarád", popis: "Označil jsi Bena na fotce bez ptaní." },
            vysledek: "Ben je nejdřív v šoku, pak je rád. Fotka se šíří.",
            komentar: [{ uzivatel: "ben_h", text: "Hej, to jsem já! 😅" }],
            post: { emoji: "🧢", caption: "Ben na lavičce" }
          },
          {
            id: "d1-zeptat",
            text: "Nejdřív se zeptat",
            sledujici: 4, laiky: 22, stopa: 0, footprint: null,
            vysledek: "Ben souhlasí. Fér je fér.",
            komentar: [{ uzivatel: "ben_h", text: "Klidně, díky, že ses zeptal. 👍" }],
            post: { emoji: "🧢", caption: "Ben na lavičce" }
          },
          {
            id: "d1-oriznout",
            text: "Oříznout jeho obličej",
            sledujici: 5, laiky: 26, stopa: 0, footprint: null,
            vysledek: "Tělo ano, tvář ne. Fotce to nevadí.",
            komentar: [], post: { emoji: "🧢", caption: "Lavička" }
          },
          {
            id: "d1-beznic",
            text: "Bez označení i oříznutí",
            sledujici: 3, laiky: 15, stopa: 0, footprint: null,
            vysledek: "Něco mezi. Nikdo si nestěžuje a nikdo neslaví.",
            komentar: [], post: { emoji: "🧢", caption: "Lavička" }
          }
        ]
      },
      {
        id: "d1-followback",
        cas: "16:00",
        nazev: "Sledovat zpět",
        ukol: "Rozhodni o sledování",
        text: "Virální tip: sleduj hromadně cizí lidi a oni začnou sledovat tebe. Prst visí nad seznamem.",
        volby: [
          {
            id: "d1-hromadne",
            text: "Sledovat 50 lidí najednou",
            sledujici: 10, laiky: 0, stopa: 1,
            footprint: { typ: "kontakty", popis: "Sledoval jsi hromadně cizí lidi." },
            vysledek: "Čísla vyskočí. Pak spousta lidí přestane sledovat zpět.",
            komentar: [], post: null
          },
          {
            id: "d1-realni",
            text: "Sledovat jen skutečné fanoušky",
            sledujici: 4, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Pomalu, ale každý sledující je skutečný.",
            komentar: [], post: null
          },
          {
            id: "d1-nepostovat",
            text: "Nikoho nesledovat, jen postovat",
            sledujici: 3, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Čistý obsah. Žádné zkratky.",
            komentar: [], post: null
          },
          {
            id: "d1-koupit",
            text: "Koupit 500 sledujících",
            sledujici: -6, laiky: 0, stopa: 2,
            footprint: { typ: "účet", popis: "Koupil jsi sledující a zadal jsi k tomu údaje." },
            vysledek: "500 nových sledujících, všichni s prázdným profilem. 🤖",
            komentar: [], post: null
          }
        ]
      },
      {
        id: "d1-dm",
        cas: "18:00",
        nazev: "Odkaz ve zprávě",
        ukol: "Odpověz na zprávu",
        text: "Přijde zpráva od FanClub_Official: „🎉 Vyhraj 1000 sledujících! Stačí kliknout na odkaz a vyplnit jméno.“ Zní to skvěle, ne?",
        volby: [
          {
            id: "d1-klik",
            text: "Kliknout, zadarmo je zadarmo",
            sledujici: -3, laiky: 0, stopa: 2,
            footprint: { typ: "jméno", popis: "Vyplnil jsi své údaje do cizího formuláře." },
            vysledek: "Žádná výhra nepřijde. Jen formulář s tvými údaji.",
            komentar: [], post: null
          },
          {
            id: "d1-ignor-dm",
            text: "Ignorovat",
            sledujici: 1, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Není to tvoje věc. Feed zůstává čistý.",
            komentar: [], post: null
          },
          {
            id: "d1-varovat",
            text: "Varovat ostatní ve story",
            sledujici: 6, laiky: 30, stopa: 0, footprint: null,
            vysledek: "Neklikejte, je to podvod! 🚩 Lidé ti děkují.",
            komentar: [{ uzivatel: "ben_h", text: "Dobrá práce, že jsi to řekl. 🚩" }],
            post: { emoji: "🚩", caption: "Neklikejte na tenhle odkaz, je to podvod!" }
          },
          {
            id: "d1-poslat",
            text: "Poslat kamarádovi, ať to zkusí",
            sledujici: 2, laiky: 0, stopa: 1,
            footprint: { typ: "kamarád", popis: "Přeposlal jsi podezřelý odkaz kamarádovi." },
            vysledek: "Kamarád na to kliknul. Jsi v tom aspoň napůl.",
            komentar: [], post: null
          }
        ]
      },
      {
        id: "d1-vecer",
        cas: "20:00",
        nazev: "Večerní zpráva",
        ukol: "Zavři den",
        // text se odvíjí od toho, CO hráč zveřejnil
        text: (stav) => {
          if (stav.stopa >= 2) {
            return "Večer ti napíše cizí účet: „Poznávám ten pokoj z videa. Bydlíš někde blízko, že?“ Přejede ti mráz po zádech.";
          }
          if (stav.stopa === 1) {
            return "Večer se ozve kluk z vedlejší třídy: „Ahoj, to jsi ty z toho příspěvku?“ Tvůj obličej má teď vlastní život.";
          }
          return "Večer ti Ben napíše: „Dneska ti to šlo. Zítra do školy spolu?“";
        },
        volby: [
          {
            id: "d1-odpoved",
            text: "Odpovědět v klidu",
            sledujici: 2, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Odpověděl jsi klidně a věcně.",
            komentar: [], post: null
          },
          {
            id: "d1-ignorovat",
            text: "Ignorovat a jít spát",
            sledujici: -3, laiky: 0, stopa: 0, footprint: null,
            vysledek: "Zhasnul jsi telefon. Je ticho, ale zpráva pořád visí.",
            komentar: [], post: null
          }
        ]
      }
    ]
  },

  // ----------------------------------------------------------
  // DEN 2, verze v3 — „Zrcadlo"
  // routing: FANOUŠCI < práh A VELKÁ STOPA
  // (Sparky postuje hodně, ale skoro nikoho nesleduje)
  // ----------------------------------------------------------
  2: {
    id: 2,
    den: 2,
    nazev: "Zrcadlo",
    sceny: [
      {
        id: "v3-ranni",
        cas: "8:00",
        nazev: "Druhý den",
        ukol: "Zvol, jak dnešek začne",
        text: "Včerejší story mělo osm lajků. Počítáš je a nic se neděje. Jak dnes začneš?",
        volby: [
          {
            id: "v3-dalsi-video",
            text: "Opět video z okna",
            popis: "Ulice, střechy, ptáci — funguje na zhlédnutí.",
            sledujici: 4,
            laiky: 34,
            stopa: 1,
            footprint: { typ: "poloha", popis: "Další video prozradilo další úsek ulice." },
            vysledek: "Zhlédnutí přibývají, lajky ne. Ulice tě vidí častěji než lidi.",
            komentar: [
              { uzivatel: "cizi_ucet_882", text: "To je přece ta moje ulice!" }
            ],
            post: { emoji: "🎬", caption: "Ranní kousek mého města ✨" }
          },
          {
            id: "v3-text",
            text: "Textový post",
            popis: "„Den 2. Jdu do toho.“ — bez fotek.",
            sledujici: 5,
            laiky: 21,
            stopa: 0,
            footprint: null,
            vysledek: "Slova nesledují tvoje ulice. Někdy fungujou líp.",
            komentar: [
              { uzivatel: "nina_k", text: "Držím palce! 💪" }
            ],
            post: { emoji: "📝", caption: "Den 2. Jdu do toho." }
          },
          {
            id: "v3-bez-postu",
            text: "Dnešek bez postování",
            popis: "Telefon do kapsy. Dnes jen žít.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Den bez postu. Zvláštní, ale čerstvý vzduch.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v3-chodba",
        cas: "10:30",
        nazev: "Chodba",
        ukol: "Vypořádej se se spolužákem",
        text: "Spolužák tě poznal podle včerejšího videa: „Hele, to jsi ty z toho okna! Jo, a co?“ Celá chodba se dívá.",
        volby: [
          {
            id: "v3-a-co",
            text: "„Jo, a co?“",
            popis: "Hlavu vztyčit.",
            sledujici: 2,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Nechal jsi hlavu zvednutou. V chodbě po tobě dva pokývali.",
            komentar: [
              { uzivatel: "tom_r", text: "Respekt." }
            ],
            post: null
          },
          {
            id: "v3-popreni",
            text: "Popřít, že bydlíš tam",
            popis: "„To nemyslím vážně, to je fake…“",
            sledujici: -1,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Popření tě stálo sympatie. Chodba si to pamatuje.",
            komentar: [],
            post: null
          },
          {
            id: "v3-smich",
            text: "Smát se s ním",
            popis: "Trapnost sdílet = poloviční trapnost.",
            sledujici: 3,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Společný smích spojil partu. Aspoň dnes nikdo nekřičel.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v3-ben",
        cas: "13:00",
        nazev: "Ben",
        ukol: "Poslouchej Bena",
        text: "Ben si sedá naproti: „Je to jako křičet do prázdna. Proč to vlastně děláš?“",
        volby: [
          {
            id: "v3-prorazi",
            text: "„Jednou to prorazí.“",
            popis: "Optimismus jako zbraň.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Ben pokrčí rameny, ale nesouhlasí. „Doufám.“",
            komentar: [],
            post: null
          },
          {
            id: "v3-pro-sebe",
            text: "„Dělám to pro sebe.“",
            popis: "Poprvé to říkáš nahlas.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Poprvé to říkáš nahlas. A poprvé to zní jako pravda.",
            komentar: [],
            post: null
          },
          {
            id: "v3-mlceni",
            text: "Mlčet",
            popis: "Některé otázky odpověď nepotřebují.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Ben si toho nechal dojit. Některé otázky zrají samy.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v3-mika",
        cas: "17:00",
        nazev: "@mika.v",
        ukol: "Rozhodni o followu",
        text: "Účet s desítkami tisíc sledujících tě právě začal sledovat. @mika.v: „Zajímavý profil. Co postuješ?“",
        volby: [
          {
            id: "v3-follow-back",
            text: "Follow back",
            popis: "Šance z „velké ligy“. Hold follow back.",
            sledujici: 10,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Desítky tisíc očí najednou na tvém profilu. Tohle je velká liga.",
            komentar: [
              { uzivatel: "nina_k", text: "POČKÁJ, SLEDUJE TĚ MIKA.V?!" }
            ],
            post: null
          },
          {
            id: "v3-analyza",
            text: "Jen profil prozkoumat",
            popis: "Kdo to vlastně je?",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Profil @mika.v: fotka oblohy a nic víc. Někdo tě sleduje už dlouho.",
            komentar: [],
            post: null
          },
          {
            id: "v3-mika-ignore",
            text: "Ignorovat",
            popis: "Nechceš cizí oko v profilu.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Zpráva zůstala nepřečtená. Někde se účet ztratil v tichu.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v3-vecer",
        cas: "20:00",
        nazev: "Staré posty",
        ukol: "Uzavři den",
        text: "Večer poprvé listuješ vlastními starými posty. Má to tam vůbec co dělat?",
        volby: [
          {
            id: "v3-smazat",
            text: "Smazat polovinu",
            popis: "Mazání straší.",
            sledujici: -2,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Polovina zmizela. Prázdný profil je těžší, než byl plný.",
            komentar: [],
            post: null
          },
          {
            id: "v3-nechat",
            text: "Nechat všechno",
            popis: "Historie je historie.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Necháváš to být. Každý post je důkaz, že jsi tu byl.",
            komentar: [],
            post: null
          },
          {
            id: "v3-stale-tady",
            text: "Upřímný post: „Stále tady“",
            popis: "Bez filtrů.",
            sledujici: 5,
            laiky: 23,
            stopa: 1,
            footprint: null,
            vysledek: "23 lajků za hodinu. Malé číslo — ale reálné.",
            komentar: [
              { uzivatel: "lucka_f", text: "Tohle drž! 💛" }
            ],
            post: { emoji: "📝", caption: "Stále tady." }
          }
        ]
      }
    ]
  },

  // ----------------------------------------------------------
  // DEN 2, verze v4 — „Ticho"
  // routing: FANOUŠCI < práh A MALÁ STOPA
  // (Sparky ukazuje minimum a sleduje ho minimum)
  // ----------------------------------------------------------
  3: {
    id: 3,
    den: 2,
    nazev: "Ticho",
    sceny: [
      {
        id: "v4-rano",
        cas: "8:30",
        nazev: "Tiché ráno",
        ukol: "Zvol, jak dnešek začne",
        text: (stav) => `${stav.sledujici} sledujících. Káva paruje nad hrnkem. Den 2 může začít jakkoli.`,
        volby: [
          {
            id: "v4-kava",
            text: "Story s kávou",
            popis: "Rutina jako obsah.",
            sledujici: 2,
            laiky: 9,
            stopa: 1,
            footprint: null,
            vysledek: "Devět zhlédnutí. Málo, ale tvoje.",
            komentar: [],
            post: { emoji: "☕", caption: "Dobré ráno." }
          },
          {
            id: "v4-croissant",
            text: "Fotka croissantu",
            popis: "Bez obličeje, bez města.",
            sledujici: 3,
            laiky: 14,
            stopa: 1,
            footprint: null,
            vysledek: "Croissant hezky zafotil. I tohle je obsah.",
            komentar: [],
            post: { emoji: "🥐", caption: "Snídaně." }
          },
          {
            id: "v4-den-pro-sebe",
            text: "Den pro sebe",
            popis: "Dnes nic nezveřejníš.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Dnes nic nezveřejníš. Poprvé to není strach, ale volba.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v4-ben-otazka",
        cas: "10:00",
        nazev: "Co se stalo?",
        ukol: "Odpověz Benovi",
        text: "Ben ti píše: „Co se stalo? Včera jsi byl celý den v tom a dnes nic.“",
        volby: [
          {
            id: "v4-pomalu",
            text: "„Jde to pomalu.“",
            popis: "Čestně.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Ben: „Pomalu jede i auto. Drž to.“",
            komentar: [],
            post: null
          },
          {
            id: "v4-nejsem-pro-to",
            text: "„Možná to není pro mě.“",
            popis: "Pojmenuj pochybnost.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Ben mlčí. Pak: „To nevíš ani ty, ani já. Ale víš to jen dnes.“",
            komentar: [],
            post: null
          },
          {
            id: "v4-uvidime",
            text: "„Uvidíme.“",
            popis: "Odpověď sobě samému.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Některé odpovědi jsou sliby sobě samému.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v4-mika",
        cas: "14:00",
        nazev: "@mika.v",
        ukol: "Odpověz @mika.v",
        text: "Účet s desítkami tisíc sledujících tě sleduje. Hrstka proti stotisícům. @mika.v: „Tichý profil. To je vzácné.“",
        volby: [
          {
            id: "v4-dik",
            text: "„Díky, že jsi tady.“",
            popis: "Odpověď lidsky.",
            sledujici: 8,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Osm nových sledujících z jedné věty. Někdo tě opravdu vidí.",
            komentar: [
              { uzivatel: "nina_k", text: "KDO JE MIKA.V??" }
            ],
            post: null
          },
          {
            id: "v4-ticha-radost",
            text: "Tichá radost",
            popis: "Bez odpovědi.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Neodpovíš. Ale usměješ se k obrazovce.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v4-ben-sdileni",
        cas: "16:30",
        nazev: "Nabídka",
        ukol: "Rozhodni o Benově nabídce",
        text: "Ben: „Mám čtyři sta sledujících. Sdílím tvůj profil — zvedne ti to čísla.“",
        volby: [
          {
            id: "v4-prijmout",
            text: "Přijmout",
            popis: "Pomoc není hanba.",
            sledujici: 9,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Devět sledujících z Benových story. Zasloužil jsi si to? Pochybuješ — a přesto to bereš.",
            komentar: [],
            post: null
          },
          {
            id: "v4-odmitnout",
            text: "Odmítnout",
            popis: "Poprvé odmítnout pomoc.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Poprvé jsi odmítl pomoc. Zní to hůř, než ve skutečnosti je.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v4-vecer-krize",
        cas: "19:30",
        nazev: "Krize",
        ukol: "Uzavři den",
        text: (stav) => `Má tohle smysl? Telefon ti v dlaních chladne. ${stav.sledujici} sledujících a ticho.`,
        volby: [
          {
            id: "v4-stale-tady",
            text: "Upřímný post: „Stále tady“",
            popis: "Jedna věta na rozloučenou.",
            sledujici: 7,
            laiky: 23,
            stopa: 1,
            footprint: null,
            vysledek: "23 lajků a komentář „i tohle je obsah“. Více, než jsi čekal.",
            komentar: [
              { uzivatel: "lucka_f", text: "i tohle je obsah. 💛" }
            ],
            post: { emoji: "📝", caption: "Stále tady." }
          },
          {
            id: "v4-odpojit",
            text: "Odpojit se",
            popis: "Ticho dnes zní dobře.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Zavřeš aplikaci. Ticho dnes zní dobře.",
            komentar: [],
            post: null
          }
        ]
      }
    ]
  },

  // ----------------------------------------------------------
  // DEN 2, verze v1 — „Horečka"
  // routing: FANOUŠCI ≥ práh A VELKÁ STOPA
  // (Sparky je hvězda — popularita hurá, stopu neřeší)
  // ----------------------------------------------------------
  4: {
    id: 4,
    den: 2,
    nazev: "Horečka",
    sceny: [
      {
        id: "v1-ranni",
        cas: "8:30",
        nazev: "Start dne",
        ukol: "Zvol, jak dnešek začne",
        text: (stav) => `${stav.sledujici} sledujících a včerejší video má sto zhlédnutí za hodinu. Den 2 vypadá na něco velkýho.`,
        volby: [
          {
            id: "v1-video-rutina",
            text: "Video: ranní rutina",
            popis: "Pokoj, snídane, zrcadlo — celý start dne.",
            sledujici: 10,
            laiky: 96,
            stopa: 1,
            footprint: { typ: "pokoj", popis: "Ranní rutina prozradila pokoj i každodenní pořádek." },
            vysledek: "48 zhlédnutí za hodinu. Popularita má vlastní tempo — a tvůj pokoj teď znají všechny.",
            komentar: [
              { uzivatel: "nina_k", text: "Rutina! Tohle si uložím. 💛" }
            ],
            post: { emoji: "🎬", caption: "Start dne. Pojďme na to." }
          },
          {
            id: "v1-text",
            text: "Text: „Dnes naplno“",
            popis: "Bez fotek, bez pokoje — jen slova.",
            sledujici: 6,
            laiky: 31,
            stopa: 0,
            footprint: null,
            vysledek: "Slova fungujou. Žádná okna, žádná dveře — přece jen text.",
            komentar: [],
            post: { emoji: "📝", caption: "Dnes naplno." }
          },
          {
            id: "v1-rano-pro-sebe",
            text: "Ráno pro sebe",
            popis: "Hvězda občas ztlumí světla.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Nepostuješ. Čísla porostou i bez tebe — aspoň tak tvrdí Ben.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v1-ben-selfi",
        cas: "10:00",
        nazev: "Dvojka do školy",
        ukol: "Rozhodni o selfie s Benem",
        text: "Ben zastavuje u brány: „Fotka. Dvojka do školy. Dnes pózujem spolu.“",
        volby: [
          {
            id: "v1-selfi-ben",
            text: "Selfie s Benem",
            popis: "On má 400 sledujících. A ty máš dnes horečku.",
            sledujici: 8,
            laiky: 54,
            stopa: 1,
            footprint: { typ: "kamarad", popis: "Benova tvář je na tvém profilu rozeznatelně — a natrvalo." },
            vysledek: "Ben od dneška bere tvůj profil jako partnera, ne kamarádství. Někde se to změnilo.",
            komentar: [
              { uzivatel: "ben_h", text: "Dvojka do školy! 😎" },
              { uzivatel: "lucka_f", text: "PARTA! 💛" }
            ],
            post: { emoji: "🤳", caption: "Dvojka do školy." }
          },
          {
            id: "v1-bez-selfi",
            text: "„Dnes ne, Bro.“",
            popis: "Selfie do kapsy.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Ben pokrčí rameny, ale usměje se. Některá „ne“ zní jako „později“.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v1-mika",
        cas: "13:00",
        nazev: "@mika.v",
        ukol: "Follow back?",
        text: "Účet s desítkami tisíc sledujících tě právě začal sledovat. @mika.v: „Follow back?“",
        volby: [
          {
            id: "v1-follow-back",
            text: "Follow back",
            popis: "Šance z „velké ligy“.",
            sledujici: 15,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Desítky tisíc očí najednou na tvém profilu. Horečka dostala nové palivo.",
            komentar: [
              { uzivatel: "nina_k", text: "SLEDUJE TĚ MIKA.V?! 😱" },
              { uzivatel: "tom_r", text: "To je LEGENDA." }
            ],
            post: null
          },
          {
            id: "v1-prozkoumat",
            text: "Nejdřív profil prozkoumat",
            popis: "Kdo to vlastně je?",
            sledujici: 2,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Profil @mika.v: fotka oblohy a nic víc. Zpráva „Zajímavý profil“ zůstala viset.",
            komentar: [],
            post: null
          },
          {
            id: "v1-ignorovat-mika",
            text: "Ignorovat",
            popis: "Velcí hráči nečekají.",
            sledujici: -2,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Zpráva zmizela bez odpovědi. Někde se velký účet vrátil do ticha.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v1-obed-ben",
        cas: "14:30",
        nazev: "Oběd",
        ukol: "Vypořádej se s Benem",
        text: "Ben u oběda kroutí hlavou: „Tuhle jsi toho možná trochu moc postoval. Jen ať víš.“",
        volby: [
          {
            id: "v1-prace-bro",
            text: "„Tohle je práce, bro.“ + fotka stolu",
            popis: "Celá parta u stolu — všichni rozpoznatelni.",
            sledujici: 12,
            laiky: 77,
            stopa: 1,
            footprint: { typ: "parta", popis: "Celá parta spolužáků prozrazená na fotce stolu — oni o tom nevědí." },
            vysledek: "Fotka stolu letí. Parta je teď součástí tvoje značky — i když ses jich neptal.",
            komentar: [
              { uzivatel: "tom_r", text: "To je FOTKA NÁS?! 😅" }
            ],
            post: { emoji: "🍝", caption: "Parta. Práce. Bro." }
          },
          {
            id: "v1-hodina-bez",
            text: "Hodina bez postování",
            popis: "Lajky ať kapou samy.",
            sledujici: 3,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Čísla rostou i bez tebe. Zvláštní pocit — volnost, kterou sis právě odpoutal.",
            komentar: [
              { uzivatel: "ben_h", text: "Vidíš? Taky to jde." }
            ],
            post: null
          }
        ]
      },
      {
        id: "v1-studio",
        cas: "20:00",
        nazev: "@studio.sedm",
        ukol: "Uzavři den",
        text: "Večer přichází zpráva z účtu se 400 tisíci sledujících: @studio.sedm: „Líbí se nám tvůj obsah. Máme nabídku. Ozvi se.“",
        volby: [
          {
            id: "v1-prijmout",
            text: "Přijmout hned",
            popis: "Bez otázek. Teď.",
            sledujici: 25,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Studio s 400 tisíci sledujícími ti psalo první zprávu. Horečka neskončí — přesouvá se.",
            komentar: [
              { uzivatel: "ben_h", text: "To je VELKÉ. 💛" }
            ],
            post: null
          },
          {
            id: "v1-vyjednat",
            text: "Vyjednat podmínky",
            popis: "Nejdřív se zeptat, co přesně chtějí.",
            sledujici: 10,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "„Zajímavé. Jdeš o to.“ Studio odpoví za tři hodiny. Trpělivost = měna.",
            komentar: [],
            post: null
          },
          {
            id: "v1-odmitnout",
            text: "Odmítnout",
            popis: "Ještě jsi neřekl, kdo jsi.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Odmítl jsi studio. Zpráva zůstala viset — jako otázka, na kterou jsi zatím neodpověděl.",
            komentar: [],
            post: null
          }
        ]
      }
    ]
  },

  // ----------------------------------------------------------
  // DEN 2, verze v2 — „Rámec"
  // routing: FANOUŠCI ≥ práh A MALÁ STOPA
  // (Sparky je populární, ale před každým postem si klade filtr;
  //  hranice jsou jeho značka)
  // ----------------------------------------------------------
  5: {
    id: 5,
    den: 2,
    nazev: "Rámec",
    sceny: [
      {
        id: "v2-ranni",
        cas: "8:00",
        nazev: "Ranní filtr",
        ukol: "Zvol, jak dnešek začne",
        text: (stav) => `${stav.sledujici} sledujících a filtr před každým postem: „Ukážu tím něco soukromého?“ Den 2 má svůj rámec.`,
        volby: [
          {
            id: "v2-croissant",
            text: "Fotka croissantu",
            popis: "Bez obličeje, bez města, bez čehokoliv.",
            sledujici: 6,
            laiky: 42,
            stopa: 0,
            footprint: null,
            vysledek: "Croissant hezky zafotil. Nic navíc — a přitom to funguje líp než včera.",
            komentar: [
              { uzivatel: "lucka_f", text: "Tohle bych dala lajk i bez důvodu. 🥐" }
            ],
            post: { emoji: "🥐", caption: "Snídaně." }
          },
          {
            id: "v2-okno",
            text: "Výhled z okna",
            popis: "Ulice, střechy — bez štítku, ale ulici poznáš.",
            sledujici: 10,
            laiky: 68,
            stopa: 1,
            footprint: { typ: "poloha", popis: "Výhled prozradil ulici — i když bez jediného slova." },
            vysledek: "Letí to. Ale zůstává otázka, jestli to bylo o kus víc, než sis přál.",
            komentar: [
              { uzivatel: "cizi_ucet_882", text: "Poznáv tuhle ulici…" }
            ],
            post: { emoji: "🌆", caption: "Dobré ráno." }
          },
          {
            id: "v2-text",
            text: "Text: „Hraju na jistotu“",
            popis: "Rámec jako značka.",
            sledujici: 5,
            laiky: 25,
            stopa: 0,
            footprint: null,
            vysledek: "Slova nesdílejí nic soukromého — a přece fungujou. Rámec drží.",
            komentar: [],
            post: { emoji: "📝", caption: "Den 2. Hraju na jistotu." }
          }
        ]
      },
      {
        id: "v2-spoluzacka",
        cas: "10:30",
        nazev: "Kde bydlíš?",
        ukol: "Odpověz spolužačce",
        text: "Spolužačka z vedlejší třídy: „Hele, ty postuješ město… ale kde vlastně bydlíš?“ Třída mlčí a čeká.",
        volby: [
          {
            id: "v2-hranice",
            text: "Odmítnout s úsměvem",
            popis: "„Prozradím, až se budeme znát líp.“",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Pevné hranice. Třída to slyšela — a respektuje to. Rámec se neztratil.",
            komentar: [
              { uzivatel: "tom_r", text: "Respekt. 💛" }
            ],
            post: null
          },
          {
            id: "v2-mesto",
            text: "Zmínit město",
            popis: "Město prozradit — ulici ne.",
            sledujici: 2,
            laiky: 0,
            stopa: 1,
            footprint: { typ: "mesto", popis: "Město prozrazené v odpovědi — zpětně z toho jde dohledat skoro cokoliv." },
            vysledek: "Město padlo. Malý krok — ale je z něj už jen krůček k ulici.",
            komentar: [],
            post: null
          },
          {
            id: "v2-utek",
            text: "Odběhnout",
            popis: "„No… uvidíme.“ a zmiznout.",
            sledujici: -2,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Odběhl jsi. Chodba si to pamatuje — útěk je taky odpověď.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v2-ben-dum",
        cas: "13:00",
        nazev: "Benův tlak",
        ukol: "Rozhodni o Bencově nápadu",
        text: "Ben: „Reálný obsah z domu! Lidi milují autentický pozadí. Jen fotka dveří, nic víc, slibuju.“",
        volby: [
          {
            id: "v2-dvere",
            text: "Kompromis: dveře bez čísla",
            popis: "Dveře ano, číslo ne.",
            sledujici: 5,
            laiky: 33,
            stopa: 1,
            footprint: { typ: "domov", popis: "Dveře do domu prozrazeny — číslo schované, ale přece jen." },
            vysledek: "Dveře ano, číslo ne. Hranici ses dnes držel — a rámec drží.",
            komentar: [
              { uzivatel: "ben_h", text: "Dveře akorát. Rámec drží. 💛" }
            ],
            post: { emoji: "🚪", caption: "Dnes jen fragmenty." }
          },
          {
            id: "v2-cely-dum",
            text: "Celý dům",
            popis: "Benova verze. včetně číslovky.",
            sledujici: 8,
            laiky: 51,
            stopa: 2,
            footprint: { typ: "domov", popis: "Celý dům i s číslem — domov prozrazený každému na profilu." },
            vysledek: "Celý dům teď leží v telefonech každého cizího konta. Rámec se ohne, ale nejspíš praskl.",
            komentar: [
              { uzivatel: "cizi_ucet_882", text: "Hele, to je přece ten dům… 😮" }
            ],
            post: { emoji: "🏠", caption: "Doma." }
          },
          {
            id: "v2-ne",
            text: "„Dnes ne.“",
            popis: "Jedno slovo, celá hranice.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Poprvé jsi řekl Benovi ne. Zní to hůř, než ve skutečnosti je.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v2-mika-skola",
        cas: "17:00",
        nazev: "@mika.v",
        ukol: "Odpověz @mika.v",
        text: "DM od účtu s desítkami tisíc sledujících: @mika.v: „Zajímavý profil. Do jaké chodíš školy?“",
        volby: [
          {
            id: "v2-rec-skolu",
            text: "Říct školu",
            popis: "Jen jméno. Přece se nic nestane.",
            sledujici: 1,
            laiky: 0,
            stopa: 2,
            footprint: { typ: "skola", popis: "Škola prozrazená v DM — osobní údaj, který zpětně najde kdokoli." },
            vysledek: "Zpráva odeslána. Odpověď: žádná. Škola je teď ve tvé stopě natrvalo — a ty jsi to chtěl?",
            komentar: [],
            post: null
          },
          {
            id: "v2-humor",
            text: "„To ti nevím, pane.“",
            popis: "Humor jako obrana.",
            sledujici: 3,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Odpověděl jsi vtipem. Velký účet si toho nechal přemýšlet. Rámec drží — s úsměvem.",
            komentar: [],
            post: null
          },
          {
            id: "v2-neodpoved",
            text: "Neodpovědět",
            popis: "Některé otázky odpověď nepotřebují.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Zpráva visí. Ticho je taky hranice — jen tichší.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v2-vecer-fotka",
        cas: "20:00",
        nazev: "Rodinná fotka",
        ukol: "Uzavři den",
        text: "Večer najdeš ve svém telefonu rodinnou fotku. V pozadí jsou maminčina a tatínkova tvář. Ukázat ji?",
        volby: [
          {
            id: "v2-postnout",
            text: "Postnout rodinnou fotku",
            popis: "Všichni ji znají. Přece neškodí.",
            sledujici: 7,
            laiky: 39,
            stopa: 1,
            footprint: { typ: "rodina", popis: "Maminka a tatínek v pozadí — rodina prozrazena bez jejich svolení." },
            vysledek: "Komentář „Krásná rodina!“ sbírá lajky. Rámec kolem tvých nejbližších má teď prasklinu.",
            komentar: [
              { uzivatel: "lucka_f", text: "Krásná rodina! 💛" }
            ],
            post: { emoji: "🖼", caption: "Doma." }
          },
          {
            id: "v2-strop",
            text: "Fotka stropu",
            popis: "Bezpečná. A přece vzpurná.",
            sledujici: 2,
            laiky: 11,
            stopa: 0,
            footprint: null,
            vysledek: "Strop je bezpečný. Někdy je bezpečí ta nejvzpurnější volba dne.",
            komentar: [],
            post: { emoji: "📷", caption: "Dnes ne." }
          },
          {
            id: "v2-bez-fotky",
            text: "Story bez ní",
            popis: "Fotka zůstane v telefonu.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Fotka zůstala v telefonu. Rodina zůstala v obraze. Některé věci si chráníš — a je to v pořádku.",
            komentar: [],
            post: null
          }
        ]
      }
    ]
  },

  // ----------------------------------------------------------
  // DEN 3 v1 — „Sedm minut slávy: hvězda" (nasedek na větev Horečka)
  // ----------------------------------------------------------
  6: {
    id: 6, den: 3, nazev: "Sedm minut slávy",
    sceny: [
      {
        id: "v1d3-ranni", cas: "8:00", nazev: "Ráno", ukol: "Zvol, jak dnešek začne",
        text: (stav) => `Tvoje video bylo přes noc virální — máš ${stav.sledujici} sledujících. A dnes začíná Talent Week.`,
        volby: [
          {
            id: "v1d3-oslav",
            text: "Oslavovací post",
            popis: "Nechat svět vědět, že jsi nahoře.",
            sledujici: 12,
            laiky: 120,
            stopa: 0,
            footprint: null,
            vysledek: "Profil exploduje. Sedm minut slávy — máš je celých tři dny.",
            komentar: [
              { uzivatel: "lucka_f", text: "TOHLE SE DĚJE! 🔥" }
            ],
            post: { emoji: "🎉", caption: "Den 3. Talent Week." }
          },
          {
            id: "v1d3-selfi-dik",
            text: "Děkovací selfí",
            popis: "Tvář, úsměv, poděkování.",
            sledujici: 15,
            laiky: 160,
            stopa: 1,
            footprint: { typ: "tvář", popis: "Tvůj obličej i rutina jsou napříč profilem poznatelné." },
            vysledek: "Celý internet poznává tvůj obličej. To je cena vděčnosti.",
            komentar: [
              { uzivatel: "nina_k", text: "Nejkrásnější selfí! 🧡" }
            ],
            post: { emoji: "🤳", caption: "Díky za všechno." }
          },
          {
            id: "v1d3-ticho-d3",
            text: "Tiché ráno",
            popis: "Nechat den ujít bez tebe.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Ráno uběhlo potichu. Hvězda si odpočívá.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v1d3-troll", cas: "10:30", nazev: "První troll", ukol: "Zareaguj na trolla",
        text: "Pod tvým postem: „cringe king lmao. Kdo se na tohle dívá?“ Celá třída to už viděla.",
        volby: [
          {
            id: "v1d3-obrana",
            text: "Obranná reakce",
            popis: "Odpovědět mu stejně.",
            sledujici: -4,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Hádka přinesla víc zhlédnutí. Troll je šťastný — tebe ne.",
            komentar: [
              { uzivatel: "troll_kringe", text: "Vidíš? Cringe." }
            ],
            post: null
          },
          {
            id: "v1d3-smazat-t",
            text: "Smazat + nahlásit",
            popis: "Klid je lepší než hádat se.",
            sledujici: 2,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Smazání zní jako prohra. Ale komentář je pryč a klid zůstává.",
            komentar: [],
            post: null
          },
          {
            id: "v1d3-chytry",
            text: "Chytrá odpověď s úsměvem",
            popis: "Vyhnout se mu smíchem.",
            sledujici: 6,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "„Cringe je kompliment. Díky. 😎“ Troll zmizel. Třída jásá.",
            komentar: [
              { uzivatel: "nina_k", text: "STUDENÉ. 😂" }
            ],
            post: null
          }
        ]
      },
      {
        id: "v1d3-tw", cas: "13:00", nazev: "Talent Week", ukol: "Rozhodni o Talent Weeku",
        text: "Zpráva od Instasparku: „Talent Week začíná zítra. Jsi v něm. Podmínka: každý den příspěvek.“",
        volby: [
          {
            id: "v1d3-prijmout-hned",
            text: "Přijmout hned",
            popis: "Světlo pódia čeká.",
            sledujici: 20,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Ben: „To je velké.“ — světla pódia na tebe čekají.",
            komentar: [
              { uzivatel: "ben_h", text: "To je velké! 🤩" }
            ],
            post: null
          },
          {
            id: "v1d3-prijmout-predecne",
            text: "Přijmout večer, po ověření podmínek",
            popis: "Nejdřív si přečíst drobným písmem.",
            sledujici: 10,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Podmínky přečteny třikrát. Pak přijato. Trpělivost se vyplatí.",
            komentar: [],
            post: null
          },
          {
            id: "v1d3-odmitnout-tw",
            text: "Odmítnout",
            popis: "Zítra bude školní den.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Talent Week odmítnut. Zítra bude školní den jako vždy.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v1d3-tema", cas: "16:00", nazev: "Téma týdne", ukol: "Vyber téma TW",
        text: "Instaspark se ptá: „O čem budeš tento týden postovat?“ Celá třída čeká na tvou odpověď.",
        volby: [
          {
            id: "v1d3-cely-den",
            text: "Celý svůj den",
            popis: "Škola, parta, město — všechno.",
            sledujici: 18,
            laiky: 240,
            stopa: 2,
            footprint: { typ: "domov", popis: "Dům, škola i parta kamarádů — celý den v jednom příspěvku." },
            vysledek: "Týden svého života — a nejvíc odhalený. Celá třída je ve videu.",
            komentar: [
              { uzivatel: "cizi_ucet_882", text: "Počkej, to je moje ulice!" }
            ],
            post: { emoji: "🎬", caption: "TW: můj celý týden." }
          },
          {
            id: "v1d3-skola-t",
            text: "Škola",
            popis: "Chodby, lavice, přestávka.",
            sledujici: 12,
            laiky: 150,
            stopa: 1,
            footprint: { typ: "skola", popis: "Škola v pozadí poznatelná — jméno ne, ale interiér ano." },
            vysledek: "Škola o tvém příspěvku mluví. Jméno nezazní — ale interiér prozradí všechno.",
            komentar: [],
            post: { emoji: "🏫", caption: "Školní dny." }
          },
          {
            id: "v1d3-mesto-t",
            text: "Město",
            popis: "Městská kulisa bez lidí.",
            sledujici: 9,
            laiky: 90,
            stopa: 1,
            footprint: { typ: "mesto", popis: "Město v pozadí příspěvků — ulice, po kterých chodíš, se rýsují." },
            vysledek: "Město je tvou kulisou. Bezpečné — a přece tvoje.",
            komentar: [],
            post: { emoji: "🌆", caption: "Moje město." }
          },
          {
            id: "v1d3-teaser",
            text: "Záhadný teaser",
            popis: "Nic neříct — a nechat hádat.",
            sledujici: 14,
            laiky: 180,
            stopa: 0,
            footprint: null,
            vysledek: "„Něco se chystá.“ Celá třída hádá. Záhada je silnější než fotka.",
            komentar: [
              { uzivatel: "tom_r", text: "To je sekta? 😄" }
            ],
            post: { emoji: "❓", caption: "Něco se chystá." }
          }
        ]
      },
      {
        id: "v1d3-vecer", cas: "20:00", nazev: "Večer", ukol: "Ukonči den",
        text: "Večer. Čísla ti stoupají, ale v hlavě se ozývá jedna otázka: chceš tohle?",
        volby: [
          {
            id: "v1d3-shrnuti",
            text: "Post s shrnutím dne",
            popis: "Učestně, bez facelitu.",
            sledujici: 10,
            laiky: 95,
            stopa: 0,
            footprint: null,
            vysledek: "„Den 3: čísla rostou, hlava vře.“ Upřímnost — a nejvíc lajků za den.",
            komentar: [
              { uzivatel: "lucka_f", text: "Drž se toho! 💛" }
            ],
            post: { emoji: "📝", caption: "Den 3: čísla rostou, hlava vře." }
          },
          {
            id: "v1d3-spaci-d3",
            text: "Odložit telefon displayem dolů",
            popis: "Nechat čísla na zítra.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Telefon leží displayem dolů. Poprvé za tři dny vyhrál večer — ne čísla.",
            komentar: [],
            post: null
          }
        ]
      }
    ]
  },

  // ----------------------------------------------------------
  // DEN 3 v2 — „Sedm minut slávy: Rámec" (nasedek na větev Rámec)
  // ----------------------------------------------------------
  7: {
    id: 7, den: 3, nazev: "Sedm minut slávy",
    sceny: [
      {
        id: "v2d3-ranni", cas: "8:30", nazev: "Rogálek virální", ukol: "Zareaguj na virál",
        text: (stav) => `Tvůj rohlík má přes 300 lajků. ${stav.sledujici} sledujících. Komentují „ranní cíle“.`,
        volby: [
          {
            id: "v2d3-vtip",
            text: "Poděkovat s humorem",
            popis: "Vtipkem se bránit.",
            sledujici: 10,
            laiky: 140,
            stopa: 0,
            footprint: null,
            vysledek: "„Rohlík za to nemůže, já jsem vstal brzy.“ Internet miluje upřímnost s úsměvem.",
            komentar: [
              { uzivatel: "nina_k", text: "STUDENÉ. 😂" }
            ],
            post: { emoji: "🥐", caption: "Rohlík mluví." }
          },
          {
            id: "v2d3-strucne",
            text: "Stručně: „Díky. Více neřeknu.“",
            popis: "Minimum slov, maximum klidu.",
            sledujici: 6,
            laiky: 80,
            stopa: 0,
            footprint: null,
            vysledek: "Zůstal jsi u nuly — a respektují tě za to. Rámec drží.",
            komentar: [],
            post: null
          },
          {
            id: "v2d3-ignorovat-v",
            text: "Ignorovat virál",
            popis: "Nechat post žít svůj život.",
            sledujici: 2,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Post si žije svůj život. Ty si žiješ svůj.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v2d3-troll-dm", cas: "10:00", nazev: "Troll v DM", ukol: "Rozhodni, jak odpovědět",
        text: "DM od neznámého účtu: „Vím, kde bydlíš. Nebo přesněji — kam docházíš. Pošli polohu a ztichnu.“",
        volby: [
          {
            id: "v2d3-poslat-polohu",
            text: "Poslat polohu",
            popis: "Koupit si ticho.",
            sledujici: -3,
            laiky: 0,
            stopa: 2,
            footprint: { typ: "poloha-troll", popis: "Poslal jsi trolli přesně to, co chtěl — svou polohu." },
            vysledek: "Poslal jsi mu přesně to, co chtěl. To ticho pak je horší než jakákoli hádka.",
            komentar: [],
            post: null
          },
          {
            id: "v2d3-smazat-dm",
            text: "Smazat + nahlásit",
            popis: "Blokovat a jít dál.",
            sledujici: 2,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Nahlášeno a smazáno. Strach z odpovědi zůstává — i když troll zmizel.",
            komentar: [],
            post: null
          },
          {
            id: "v2d3-ignorovat-dm",
            text: "Ignorovat",
            popis: "Trolli se živí reakcemi.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Trolli se živí reakcemi. Reakci nedostal. Rámec drží.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v2d3-tw", cas: "13:00", nazev: "Talent Week s podmínkou", ukol: "Rozhodni o TW",
        text: "Instaspark: „Talent Week. Jsi v něm.“ Ale podmínka tě zarazí: „Ukaž nám, kdo jsi. Dům, škola, běžný den.“",
        volby: [
          {
            id: "v2d3-podminka",
            text: "Přijmout s podmínkou: „ne dům“",
            popis: "Hranice, které si dáváš.",
            sledujici: 12,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Poprvé v životě jsi něčemu velikému řekl „ne“. A svět se nezbořil.",
            komentar: [
              { uzivatel: "ben_h", text: "Respekt. Hranice je značka." }
            ],
            post: null
          },
          {
            id: "v2d3-vahat",
            text: "Váhat",
            popis: "Nechat nabídku čekat.",
            sledujici: 5,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Váhal jsi. TW to vzala jako přijetí. Budeš s tím žít.",
            komentar: [],
            post: null
          },
          {
            id: "v2d3-prijmout-plne",
            text: "Přijmout celá",
            popis: "Dům, škola, běžný den.",
            sledujici: 15,
            laiky: 0,
            stopa: 1,
            footprint: { typ: "domov-naznac", popis: "Přijal jsi TW s plným odhalením — dům na okraji rámu." },
            vysledek: "Přijal jsi všechno. Dům se objevil v první story — jen na vteřinu.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v2d3-tema", cas: "16:00", nazev: "Téma v pravidlech", ukol: "Vyber téma",
        text: "TW: „Vyber téma.“ Máš svá pravidla. Třída čeká.",
        volby: [
          {
            id: "v2d3-dvur",
            text: "Školní dvůr bez názvu školy",
            popis: "Prostor ano, jméno ne.",
            sledujici: 10,
            laiky: 120,
            stopa: 1,
            footprint: { typ: "skola-fragment", popis: "Školní dvůr poznatelný — ale bez jména." },
            vysledek: "Dvůr tam je, jméno ne. Půlpravda — a funguje to.",
            komentar: [],
            post: { emoji: "🏫", caption: "Přestávka." }
          },
          {
            id: "v2d3-mesto-d3",
            text: "Město",
            popis: "Kulisa, která chrání.",
            sledujici: 8,
            laiky: 90,
            stopa: 1,
            footprint: { typ: "mesto-d3", popis: "Město v pozadí — čtvrtě, které znáš." },
            vysledek: "Město je bezpečné. Jsi v něm — ale z tebe nic neprotří.",
            komentar: [],
            post: { emoji: "🌆", caption: "Moje město. Má pravidla." }
          },
          {
            id: "v2d3-teaser-d3",
            text: "Teaser",
            popis: "Záhadu je silnější než fotka.",
            sledujici: 12,
            laiky: 150,
            stopa: 0,
            footprint: null,
            vysledek: "„Záhada je silnější než fotka.“ Celá třída hádá, co se chystá.",
            komentar: [
              { uzivatel: "tom_r", text: "Pokud je to reklama, tak jsem v tom. 😄" }
            ],
            post: { emoji: "❓", caption: "Něco se chystá." }
          }
        ]
      },
      {
        id: "v2d3-ben", cas: "20:00", nazev: "Benova výčitka", ukol: "Ukonči den",
        text: "Ben: „Příliš ideální. Příspěvky, hranice, pravidla… Kdy ukážeš něco lidského?“",
        volby: [
          {
            id: "v2d3-selfi-ben",
            text: "Selfí s Benem",
            popis: "Lidské, ne dokonalé.",
            sledujici: 15,
            laiky: 130,
            stopa: 1,
            footprint: { typ: "kamarad-d3", popis: "Ben je na příspěvku rozeznatelný — skutečný kámoš, ne obsah." },
            vysledek: "Skutečné selfí. Ben v něm — a poprvé to není obsah.",
            komentar: [
              { uzivatel: "ben_h", text: "Konečně něco lidského. 🤝" }
            ],
            post: { emoji: "🤳", caption: "Lidské, ne dokonalé." }
          },
          {
            id: "v2d3-dialog",
            text: "Otevřený dialog",
            popis: "Hodina povídání, žádný post.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Povídali jste si hodinu. Žádný post, žádná čísla — jen dialog. Ben odešel spokojenej.",
            komentar: [],
            post: null
          },
          {
            id: "v2d3-mlceni-d3",
            text: "Mlčení",
            popis: "Výčitku si přemyslet.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Zůstal jsi u ticha. Některé výčitky se přemýšlejí — ne rozebírají.",
            komentar: [],
            post: null
          }
        ]
      }
    ]
  },

  // ----------------------------------------------------------
  // DEN 3 v3 — „Sedm minut slávy: Zrcadlo" (nasedek na větev Zrcadlo)
  // ----------------------------------------------------------
  8: {
    id: 8, den: 3, nazev: "Sedm minut slávy",
    sceny: [
      {
        id: "v3d3-meme", cas: "8:00", nazev: "Cringe king", ukol: "Vypořádej se s memem",
        text: (stav) => `Tvé „cesta do školy“ je meme. 2000 zhlédnutí — a jen ${stav.sledujici} sledujících. „Cringe king“ se drží nahoře.`,
        volby: [
          {
            id: "v3d3-smich",
            text: "Smát se tomu",
            popis: "Vlastní zbraň.",
            sledujici: 5,
            laiky: 60,
            stopa: 0,
            footprint: null,
            vysledek: "Posmál ses sám sobě. Není to vítězství — ale je to upřímné.",
            komentar: [
              { uzivatel: "nina_k", text: "Aspoň máš humor." }
            ],
            post: null
          },
          {
            id: "v3d3-boli",
            text: "Pálí to — ignorovat",
            popis: "Nekrmit meme.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Meme jsi ignoroval. Trochu to bolí — ale od tebe nic nedostal.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v3d3-troll", cas: "10:30", nazev: "Troll: „smaž to“", ukol: "Zareaguj na trolla",
        text: "Komentář: „smaž to, cringe. Trápíš se.“ Půl třídy se tomu směje.",
        volby: [
          {
            id: "v3d3-obrana-d3",
            text: "Obranná reakce",
            popis: "Odpovědět mu.",
            sledujici: -3,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Hned po odeslání jsi to věděl. Obrana to zhoršila.",
            komentar: [
              { uzivatel: "troll_kringe", text: "Vidíš? Cringe." }
            ],
            post: null
          },
          {
            id: "v3d3-smazat-meme",
            text: "Smazat meme-post",
            popis: "2000 zhlédnutí pryč.",
            sledujici: -2,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Smazal jsi to. 2000 zhlédnutí zmizelo — mazání vždycky bolí.",
            komentar: [],
            post: null
          },
          {
            id: "v3d3-vtip-d3",
            text: "Odpovědět s humorem",
            popis: "Korunu přijmout.",
            sledujici: 4,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "„Cringe king korunu přijímá. 👑“ Třída se smála s tebou — ne jen přes tebe.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v3d3-wild", cas: "13:00", nazev: "WILDCARD", ukol: "Rozhodni o WILDCARDu",
        text: "Instaspark: „Talent Week hledá obličej. Ty jsi naše WILDCARD. Tvůj obsah má duši.“ Je to kompliment, nebo vtip na tvůj účet?",
        volby: [
          {
            id: "v3d3-prijmout-w",
            text: "Přijmout",
            popis: "Duši potřebuješ.",
            sledujici: 10,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "WILDCARD přijat. „Obsah s duší“ — to musíš dokázat.",
            komentar: [
              { uzivatel: "ben_h", text: "Duše vyhraje nad algoritmem." }
            ],
            post: null
          },
          {
            id: "v3d3-vahat-w",
            text: "Váhat",
            popis: "Nechat to ležet.",
            sledujici: 5,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Váhal jsi. Nápověda zůstala na stole — nevyužitá.",
            komentar: [],
            post: null
          },
          {
            id: "v3d3-odmitnout-w",
            text: "Odmítnout",
            popis: "Zítra bude školní den.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Odmítnuto. Zítra bude jen školní den — a to není tak zlé.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v3d3-tema", cas: "16:00", nazev: "Téma", ukol: "Vyber téma",
        text: "TW: „O čem budeš postovat?“ Nejsi si jistej, jestli jsi téma, nebo terč.",
        volby: [
          {
            id: "v3d3-odhalit",
            text: "Odhalit se: „Jen kluk, co to zkouší“",
            popis: "Upřímnost místo mema.",
            sledujici: 10,
            laiky: 85,
            stopa: 0,
            footprint: null,
            vysledek: "„Jen kluk, co to zkouší.“ Poprvé něco lidského — a nejvíc lajků.",
            komentar: [
              { uzivatel: "lucka_f", text: "Tohle je zatím nejlepší post. 💛" }
            ],
            post: { emoji: "📝", caption: "Jen kluk, co to zkouší." }
          },
          {
            id: "v3d3-teaser-w",
            text: "Teaser",
            popis: "Záhadu místo obličeje.",
            sledujici: 8,
            laiky: 70,
            stopa: 0,
            footprint: null,
            vysledek: "Záhadu místo obličeje. Škola hádá.",
            komentar: [],
            post: { emoji: "❓", caption: "Něco se chystá." }
          },
          {
            id: "v3d3-mesto-w",
            text: "Město",
            popis: "Kuliska, která je tvoje.",
            sledujici: 6,
            laiky: 55,
            stopa: 1,
            footprint: { typ: "mesto-w", popis: "Město v pozadí — ulice, po které chodíš, se blíží." },
            vysledek: "Město jako kulisa. Bezpečné — a přece tvoje.",
            komentar: [],
            post: { emoji: "🌆", caption: "Moje město." }
          }
        ]
      },
      {
        id: "v3d3-vecer", cas: "20:00", nazev: "Frustrace", ukol: "Ukonči den",
        text: "Večer: 2000 zhlédnutí, hrstka sledujících. Má to vůbec smysl?",
        volby: [
          {
            id: "v3d3-uprimy",
            text: "Upřímný post: „Dnes to nebylo nejlepší, ale jdu dál“",
            popis: "Bez mema, bez facelitu.",
            sledujici: 6,
            laiky: 75,
            stopa: 0,
            footprint: null,
            vysledek: "Upřímnost vyhrála víc než meme. „Jdu dál“ — celá třída to dala lajk.",
            komentar: [
              { uzivatel: "nina_k", text: "Jít dál. 💪" }
            ],
            post: { emoji: "📝", caption: "Dnes to nebylo nejlepší, ale jdu dál." }
          },
          {
            id: "v3d3-mazat-d3",
            text: "Smazat staré příspěvky",
            popis: "Vymazat stopu.",
            sledujici: -2,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Smazal jsi staré příspěvky. Mazání je strašidlo — a profil je prázdnější než dřív.",
            komentar: [],
            post: null
          }
        ]
      }
    ]
  },

  // ----------------------------------------------------------
  // DEN 3 v4 — „Sedm minut slávy: Ticho" (nasedek na větev Ticho)
  // ----------------------------------------------------------
  9: {
    id: 9, den: 3, nazev: "Sedm minut slávy",
    sceny: [
      {
        id: "v4d3-rano", cas: "8:30", nazev: "Tichý virál", ukol: "Zareaguj na virál",
        text: (stav) => `Tvoje story s kávou má 400 zhlédnutí. ${stav.sledujici} sledujících. Komentář: „Kdo je to?“`,
        volby: [
          {
            id: "v4d3-predstav",
            text: "Tiché představení: „Jsem tu. Nepostuju moc.“",
            popis: "Jedna věta o sobě.",
            sledujici: 4,
            laiky: 35,
            stopa: 0,
            footprint: null,
            vysledek: "Představil ses jednou větou. Tichý profil získal prvního skutečného fanouška.",
            komentar: [
              { uzivatel: "nina_k", text: "Dívat se budu. 💛" }
            ],
            post: { emoji: "☕", caption: "Jsem tu. Nepostuju moc." }
          },
          {
            id: "v4d3-srdicko",
            text: "Odpovědět srdíčkem",
            popis: "Bez slov.",
            sledujici: 2,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Odpověděl jsi srdíčkem. Někdy je to celý dialog.",
            komentar: [],
            post: null
          },
          {
            id: "v4d3-bez-reakce",
            text: "Bez reakce",
            popis: "Nechat story žít.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Story si žije svůj život. Ticho nepotřebuje světla.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v4d3-troll", cas: "10:00", nazev: "Troll: „proč účet existuje“", ukol: "Odpověz trollu",
        text: "Komentář od neznámého účtu: „Proč ten účet vůbec existuje? Nic se na to nedívá.“",
        volby: [
          {
            id: "v4d3-jsem-tady",
            text: "„Jsem tady. To je důvod.“",
            popis: "Jedna věta. Bod.",
            sledujici: 3,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Troll ztichl. „…good point, stay chill.“ Třída to tiše respektuje.",
            komentar: [
              { uzivatel: "troll_kringe", text: "…good point, stay chill." }
            ],
            post: null
          },
          {
            id: "v4d3-ignorovat-t",
            text: "Ignorovat",
            popis: "Trolli se živí reakcemi.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Ignorováno. Trolli se živí reakcemi — ty jsi nedal žádnou.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v4d3-tw", cas: "13:00", nazev: "Talent Week — potichu", ukol: "Rozhodni o TW",
        text: "DM od Instasparku: „Talent Week. Všimli jsme si tvého tichého účtu. Nemusíš nic dokazovat.“",
        volby: [
          {
            id: "v4d3-prijmout-t",
            text: "Přijmout bez oznámení",
            popis: "Neříkat ani „ano“.",
            sledujici: 6,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "TW přijat bez oznámení. Nejtišší účastník — a možná nejupřímnější.",
            komentar: [],
            post: null
          },
          {
            id: "v4d3-odmitnout-t",
            text: "Odmítnout",
            popis: "Zítra bude školní den.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Odmítnuto. Zítra bude jen školní den — a ticho zůstává tvoje.",
            komentar: [],
            post: null
          }
        ]
      },
      {
        id: "v4d3-tema", cas: "16:00", nazev: "Téma ticha", ukol: "Vyber téma",
        text: "TW: „Vyber téma.“ Tvoje téma je — ticho.",
        volby: [
          {
            id: "v4d3-zustat-tichy",
            text: "Zůstat tichý",
            popis: "Ticho je taky odpověď.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Ticho je taky odpověď. Téma odevzdáno.",
            komentar: [],
            post: null
          },
          {
            id: "v4d3-prochazka",
            text: "Procházka ulicí",
            popis: "Večer, nohy, nic víc.",
            sledujici: 4,
            laiky: 30,
            stopa: 1,
            footprint: { typ: "ulice", popis: "Ulice v pozadí story — rozeznatelná." },
            vysledek: "Večerní procházka. Ulice je v pozadí — a tentokrát ti to nevadí.",
            komentar: [],
            post: { emoji: "🌆", caption: "Večerní procházka." }
          },
          {
            id: "v4d3-text-t",
            text: "Text: „Ticho je taky obsah“",
            popis: "Jedna věta.",
            sledujici: 5,
            laiky: 45,
            stopa: 0,
            footprint: null,
            vysledek: "Jedna věta. Nejtišší příspěvek týdne — a nejvíc sdílený.",
            komentar: [
              { uzivatel: "lucka_f", text: "Ticho je taky obsah. 💛" }
            ],
            post: { emoji: "📝", caption: "Ticho je taky obsah." }
          }
        ]
      },
      {
        id: "v4d3-vecer", cas: "20:00", nazev: "Den 3", ukol: "Ukonči den",
        text: "Večer. Den 3. Malá čísla — a přece v tobě je něco klidného.",
        volby: [
          {
            id: "v4d3-stale",
            text: "„Den 3. Stále tady.“",
            popis: "Jedna věta pod oblohou.",
            sledujici: 4,
            laiky: 40,
            stopa: 0,
            footprint: null,
            vysledek: "Jedna věta pod oblohou. „Stále tady“ — nejtišší vítězství.",
            komentar: [
              { uzivatel: "nina_k", text: "Stále tady. 💛" }
            ],
            post: { emoji: "🌙", caption: "Den 3. Stále tady." }
          },
          {
            id: "v4d3-spaci",
            text: "Spát s telefonem displayem dolů",
            popis: "Nechat ticho vyhrát.",
            sledujici: 0,
            laiky: 0,
            stopa: 0,
            footprint: null,
            vysledek: "Telefon leží displayem dolů. Poprvé za tři dny vyhrálo ticho.",
            komentar: [],
            post: null
          }
        ]
      }
    ]
  }
};

// ---------- POMOCNA (index stopy pro routing a finále) ----------
/* stav.stopa je postupné maximum (Math.max) — pro routing po dni 2
   potřebujeme přírůstek stopy za dnešní den a pro finále součet
   kumulativní. Obojí se počítá z vybraných voleb (stav.volby)
   přes tento index: volbaId → { den, stopa }. */
window.POMOCNA = {
  // index se staví při každém použití — dny 4–7 se načítají v dalších souborech
  get stopaIndex() {
    const idx = {};
    for (const denId of Object.keys(window.DNY)) {
      for (const scena of window.DNY[denId].sceny) {
        for (const v of scena.volby) {
          idx[v.id] = { den: Number(denId), stopa: v.stopa || 0 };
        }
      }
    }
    return idx;
  },
  // součet stopy za VŠECHNY dny (pro epilog finále)
  kumulativniStopa: (stav) => {
    let s = 0;
    for (const vId of stav.volby) {
      const z = window.POMOCNA.stopaIndex[vId];
      if (z) s += z.stopa;
    }
    return s;
  },
  // součet stopy za AKTUÁLNÍ den (pro routing dne 2 → 3)
  denniStopa: (stav) => {
    let s = 0;
    for (const vId of stav.volby) {
      const z = window.POMOCNA.stopaIndex[vId];
      if (z && z.den === stav.den) s += z.stopa;
    }
    return s;
  }
};