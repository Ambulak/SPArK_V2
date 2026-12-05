/* ============================================================
   SPArK — room-postava.js
   Nová, výraznější a kreslenější verze hlavní postavy (Sparky)
   a rodina u dveří (Máma, Táta, Ben).

   Originální room.js zůstává beze změny. Tenhle soubor se načítá
   hned po něm a vymění jen vnitřek <g id="postava">. Všechna ID a
   třídy výrazů (.oci-tecka, .oci-nadsene, #postava-usmev …) zůstávají,
   takže animace a výrazy z style.css fungují beze změny.
   Odebrání souboru z index.html vrátí původní vzhled.
   ============================================================ */
(function () {
  "use strict";

  const OBRYS = "#a84a00";   // teplý tmavý obrys postavy
  const KUZE = "#ffd9b3";
  const KUZE_STIN = "#f2bd92";

  /* ---------- Sparky u stolu ---------- */
  const SPARKY = `
    <!-- tělo / mikina -->
    <g id="postava-telo" stroke="${OBRYS}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
      <!-- kapuce vzadu -->
      <path d="M229,574 q26,-26 52,0 q-8,-18 -26,-18 q-18,0 -26,18 Z" fill="#ffb347"/>
      <!-- trup -->
      <path d="M216,650 q-7,-58 13,-78 q11,-12 26,-12 q15,0 26,12 q20,20 13,78 Z" fill="#ff8c1a"/>
      <path d="M268,566 q18,18 14,84 h-12 q4,-60 -12,-84 Z" fill="#f07400" stroke="none" opacity=".55"/>
      <!-- límec kapuce -->
      <path d="M232,572 q23,20 46,0 l-3,-11 q-20,13 -40,0 Z" fill="#e67300"/>
      <!-- šňůrky -->
      <path d="M247,584 q-2,12 -1,22 M263,584 q2,12 1,22" fill="none" stroke="#fff4dc" stroke-width="2.4"/>
      <circle cx="246" cy="607" r="2.6" fill="#fff4dc" stroke-width="1.4"/>
      <circle cx="264" cy="607" r="2.6" fill="#fff4dc" stroke-width="1.4"/>
      <!-- hvězda na hrudi -->
      <path d="M255,592 l2.6,5.4 5.9,.8 -4.3,4.1 1,5.9 -5.2,-2.8 -5.2,2.8 1,-5.9 -4.3,-4.1 5.9,-.8 Z"
            fill="#ffd166" stroke="#d99a00" stroke-width="1.4"/>
      <!-- kapsa -->
      <path d="M235,622 q20,10 40,0 l3,22 h-46 Z" fill="#f98a14"/>
      <!-- paže k klávesnici -->
      <path d="M224,596 q-16,22 -7,42" fill="none" stroke="${OBRYS}" stroke-width="19"/>
      <path d="M286,596 q16,22 7,42" fill="none" stroke="${OBRYS}" stroke-width="19"/>
      <path d="M224,596 q-16,22 -7,42" fill="none" stroke="#ff8c1a" stroke-width="15"/>
      <path d="M286,596 q16,22 7,42" fill="none" stroke="#ff8c1a" stroke-width="15"/>
      <!-- manžety + ruce -->
      <ellipse cx="218" cy="637" rx="9" ry="5" fill="#e67300"/>
      <ellipse cx="292" cy="637" rx="9" ry="5" fill="#e67300"/>
      <circle cx="219" cy="645" r="8.5" fill="${KUZE}"/>
      <circle cx="291" cy="645" r="8.5" fill="${KUZE}"/>
    </g>
    <!-- krk -->
    <path d="M246,538 h18 v28 q-9,8 -18,0 Z" fill="${KUZE_STIN}" stroke="${OBRYS}" stroke-width="2" stroke-linejoin="round"/>
    <!-- hlava -->
    <g id="postava-hlava" stroke-linejoin="round" stroke-linecap="round">
      <g transform="translate(0,8)">
      <!-- vlasy vzadu -->
      <path d="M218,508 C214,472 234,452 255,452 C276,452 296,472 292,508 Z" fill="#e86c00" stroke="${OBRYS}" stroke-width="2.4"/>
      <!-- uši -->
      <circle cx="221" cy="514" r="8.5" fill="${KUZE}" stroke="${OBRYS}" stroke-width="2"/>
      <circle cx="289" cy="514" r="8.5" fill="${KUZE}" stroke="${OBRYS}" stroke-width="2"/>
      <path d="M219,512 q3,2 1,6 M291,512 q-3,2 -1,6" fill="none" stroke="#e0a577" stroke-width="1.6"/>
      <!-- obličej -->
      <ellipse cx="255" cy="513" rx="34" ry="32" fill="${KUZE}" stroke="${OBRYS}" stroke-width="2.4"/>
      <path d="M226,526 q29,30 58,0 q-4,22 -29,22 q-25,0 -29,-22 Z" fill="${KUZE_STIN}" opacity=".55" stroke="none"/>
      <!-- čelo a vlasy: ohnivý střapec -->
      <path d="M221,508 C219,486 233,472 255,472 C277,472 291,486 289,508 C284,498 277,492 268,490 C260,498 247,497 240,490 C232,494 225,500 221,508 Z"
            fill="#ff7a00" stroke="${OBRYS}" stroke-width="2.4"/>
      <path d="M232,476 l-10,-20 17,11 Z" fill="#ff7a00" stroke="${OBRYS}" stroke-width="2.2"/>
      <path d="M250,471 l2,-27 12,22 Z" fill="#ff7a00" stroke="${OBRYS}" stroke-width="2.2"/>
      <path d="M270,472 l15,-19 1,22 Z" fill="#ff7a00" stroke="${OBRYS}" stroke-width="2.2"/>
      <path d="M238,481 q10,-9 22,-9" fill="none" stroke="#ffb347" stroke-width="3.2"/>
      <!-- obličej -->
      <g id="postava-oci">
        <g class="oci-tecka">
          <ellipse cx="242" cy="512" rx="7" ry="8" fill="#ffffff" stroke="#2d3250" stroke-width="1.6"/>
          <ellipse cx="268" cy="512" rx="7" ry="8" fill="#ffffff" stroke="#2d3250" stroke-width="1.6"/>
          <circle cx="243" cy="513" r="4.6" fill="#2d3250"/>
          <circle cx="267" cy="513" r="4.6" fill="#2d3250"/>
          <circle cx="244.8" cy="510.8" r="1.7" fill="#ffffff"/>
          <circle cx="268.8" cy="510.8" r="1.7" fill="#ffffff"/>
        </g>
        <g class="oci-pulmesic">
          <path d="M235,513 q7,6 14,0" fill="none" stroke="#2d3250" stroke-width="2.8"/>
          <path d="M261,513 q7,6 14,0" fill="none" stroke="#2d3250" stroke-width="2.8"/>
        </g>
        <g class="oci-nadsene">
          <ellipse cx="242" cy="512" rx="8" ry="9" fill="#ffffff" stroke="#2d3250" stroke-width="1.6"/>
          <ellipse cx="268" cy="512" rx="8" ry="9" fill="#ffffff" stroke="#2d3250" stroke-width="1.6"/>
          <circle cx="243" cy="513" r="6" fill="#2d3250"/>
          <circle cx="267" cy="513" r="6" fill="#2d3250"/>
          <circle cx="240.8" cy="510" r="2.5" fill="#ffffff"/>
          <circle cx="264.8" cy="510" r="2.5" fill="#ffffff"/>
          <circle cx="245.6" cy="516" r="1.2" fill="#ffffff" opacity=".9"/>
          <circle cx="269.6" cy="516" r="1.2" fill="#ffffff" opacity=".9"/>
        </g>
        <g class="oci-prekwap">
          <ellipse cx="242" cy="512" rx="8.5" ry="9.5" fill="#ffffff" stroke="#2d3250" stroke-width="1.6"/>
          <ellipse cx="268" cy="512" rx="8.5" ry="9.5" fill="#ffffff" stroke="#2d3250" stroke-width="1.6"/>
          <circle cx="242" cy="513" r="2.8" fill="#2d3250"/>
          <circle cx="268" cy="513" r="2.8" fill="#2d3250"/>
        </g>
      </g>
      <!-- obočí -->
      <g id="postava-oboci" fill="none" stroke="#b34700" stroke-width="3" stroke-linecap="round">
        <g class="oboci-vychodni">
          <path d="M234,500 q8,-5 15,-1"/><path d="M261,499 q7,-4 15,1"/>
        </g>
        <g class="oboci-hore">
          <path d="M234,495 q8,-7 15,-3"/><path d="M261,492 q7,-4 15,3"/>
        </g>
      </g>
      <!-- tváře a nos -->
      <circle cx="233" cy="526" r="5.6" fill="#ff9fb4" opacity=".7"/>
      <circle cx="277" cy="526" r="5.6" fill="#ff9fb4" opacity=".7"/>
      <path d="M252,520 q3,4 6,0" fill="none" stroke="#d99a73" stroke-width="2" stroke-linecap="round"/>
      <!-- pusa -->
      <path id="postava-usmev" d="M246,530 q9,8 18,0" fill="none" stroke="#b5503a" stroke-width="2.8" stroke-linecap="round"/>
      <path id="postava-chmouc" d="M247,535 q8,-7 16,0" fill="none" stroke="#b5503a" stroke-width="2.8" stroke-linecap="round"/>
      <path id="postava-smich" d="M243,527 q12,16 24,0 Z" fill="#a63d3d" stroke="#b5503a" stroke-width="2.4"/>
      <ellipse id="postava-oceko" cx="255" cy="533" rx="3.6" ry="4.6" fill="#a63d3d" stroke="#b5503a" stroke-width="2"/>
      <!-- unavený -->
      <g class="oci-unaveny" fill="none" stroke="#2d3250" stroke-width="3" stroke-linecap="round">
        <path d="M235,514 q7,5 14,0"/><path d="M261,514 q7,5 14,0"/>
      </g>
      <g class="vrecka-unaveny" fill="none" stroke="#e08f8f" stroke-width="2" stroke-linecap="round" opacity=".9">
        <path d="M236,523 q6,3 12,0"/><path d="M262,523 q6,3 12,0"/>
      </g>
      <g class="oboci-rozhodne" fill="none" stroke="#b34700" stroke-width="3.2" stroke-linecap="round">
        <path d="M233,498 q8,0 16,5"/><path d="M261,503 q8,-5 16,-5"/>
      </g>
      <path class="pusa-rovna" d="M247,532 q8,2 16,0" fill="none" stroke="#b5503a" stroke-width="2.8" stroke-linecap="round"/>
      <path class="pusa-sirdko" d="M246,531 q9,5 17,-3" fill="none" stroke="#b5503a" stroke-width="2.8" stroke-linecap="round"/>
      <!-- hvězdička ve vlasech (blikání řídí CSS) -->
      <path id="postava-hvezdicka" d="M229,484 l2.8,5.6 6.1,.9 -4.4,4.3 1,6.1 -5.5,-2.9 -5.5,2.9 1,-6.1 -4.4,-4.3 6.1,-.9 Z"
            fill="#ffd166" stroke="#d99a00" stroke-width="1.4"/>
      </g>
    </g>
    <!-- jiskry (react) -->
    <g id="postava-jiskry">
      <path d="M204,478 l4,9 9,1 -6,6 1,9 -8,-4 -8,4 1,-9 -6,-6 9,-1 Z" fill="#ffd166"/>
      <path d="M302,492 l3,7 7,1 -5,5 1,7 -6,-3 -6,3 1,-7 -5,-5 7,-1 Z" fill="#ff8fa3"/>
    </g>`;

  /* ---------- stojící postavy: počátek = špička nohou, osa Y nahoru je záporná ---------- */
  function clovek(o) {
    const k = o.kuze || "#ffd9b3";
    const ks = o.kuzeStin || "#f0bb8e";
    const ob = o.obrys || "#5a3a2a";
    const nohy = o.sukne
      ? `<rect x="-11" y="-34" width="8" height="32" rx="3" fill="${k}" stroke="${ob}" stroke-width="1.6"/>
         <rect x="3" y="-34" width="8" height="32" rx="3" fill="${k}" stroke="${ob}" stroke-width="1.6"/>
         <path d="M-24,-84 H24 L31,-34 H-31 Z" fill="${o.sukne}" stroke="${ob}" stroke-width="2" stroke-linejoin="round"/>`
      : `<rect x="-16" y="-86" width="14" height="84" rx="5" fill="${o.kalhoty}" stroke="${ob}" stroke-width="2"/>
         <rect x="2" y="-86" width="14" height="84" rx="5" fill="${o.kalhoty}" stroke="${ob}" stroke-width="2"/>`;
    return `
    <g id="${o.id}" transform="translate(${o.x},${o.y}) scale(${o.s})" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="0" cy="3" rx="28" ry="6" fill="#00000030"/>
      ${nohy}
      <ellipse cx="-9" cy="-1" rx="9" ry="4.5" fill="${o.boty || "#3a2a22"}"/>
      <ellipse cx="9" cy="-1" rx="9" ry="4.5" fill="${o.boty || "#3a2a22"}"/>
      <!-- torzo -->
      <rect x="-23" y="-154" width="46" height="74" rx="15" fill="${o.top}" stroke="${ob}" stroke-width="2.2"/>
      ${o.topDetail || ""}
      <!-- paže -->
      <path d="M-22,-144 q-10,24 -6,50" fill="none" stroke="${ob}" stroke-width="14"/>
      <path d="M-22,-144 q-10,24 -6,50" fill="none" stroke="${o.rukav || o.top}" stroke-width="10.5"/>
      ${o.pravaRuka}
      <circle cx="-28" cy="-90" r="6.5" fill="${k}" stroke="${ob}" stroke-width="1.6"/>
      <!-- krk a hlava -->
      <rect x="-6" y="-164" width="12" height="14" fill="${ks}"/>
      ${o.vlasyZada || ""}
      <circle cx="-22" cy="-176" r="5" fill="${k}" stroke="${ob}" stroke-width="1.6"/>
      <circle cx="22" cy="-176" r="5" fill="${k}" stroke="${ob}" stroke-width="1.6"/>
      <ellipse cx="0" cy="-177" rx="22" ry="23" fill="${k}" stroke="${ob}" stroke-width="2.2"/>
      ${o.vlasy}
      <!-- tvář -->
      <circle cx="-8.5" cy="-177" r="2.7" fill="#2d3250"/>
      <circle cx="8.5" cy="-177" r="2.7" fill="#2d3250"/>
      <circle cx="-7.6" cy="-178" r="0.9" fill="#fff"/>
      <circle cx="9.4" cy="-178" r="0.9" fill="#fff"/>
      <path d="M-13,-184 q5,-3 9,-1 M4,-185 q5,-2 9,1" fill="none" stroke="${o.oboci || "#5a3a2a"}" stroke-width="2"/>
      <circle cx="-14" cy="-169" r="3.6" fill="#ff9fb4" opacity=".6"/>
      <circle cx="14" cy="-169" r="3.6" fill="#ff9fb4" opacity=".6"/>
      <path d="M-7,-166 q7,7 14,0" fill="none" stroke="#b5503a" stroke-width="2.2"/>
      ${o.doplnky || ""}
    </g>`;
  }

  const MAMA = clovek({
    id: "rodina-mama", x: 350, y: 524, s: 1,
    top: "#ee7ea0", rukav: "#ee7ea0", sukne: "#c9456d", boty: "#7a3a4a",
    topDetail: '<path d="M-10,-152 q10,12 20,0" fill="none" stroke="#fff3f6" stroke-width="3"/>',
    // pravá ruka zvednutá a mává
    pravaRuka: `<path d="M22,-144 q16,-6 18,-34" fill="none" stroke="#5a3a2a" stroke-width="14"/>
      <path d="M22,-144 q16,-6 18,-34" fill="none" stroke="#ee7ea0" stroke-width="10.5"/>
      <circle cx="40" cy="-182" r="6.5" fill="#ffd9b3" stroke="#5a3a2a" stroke-width="1.6"/>`,
    vlasyZada: '<path d="M-26,-176 q-4,-34 26,-36 q30,2 26,36 q2,28 -8,38 h-36 q-10,-10 -8,-38 Z" fill="#8a5230" stroke="#5a3a2a" stroke-width="2"/>',
    vlasy: '<path d="M-22,-178 q0,-24 22,-24 q22,0 22,24 q-10,-12 -22,-12 q-12,0 -22,12 Z" fill="#8a5230" stroke="#5a3a2a" stroke-width="2"/><circle cx="0" cy="-208" r="8" fill="#8a5230" stroke="#5a3a2a" stroke-width="2"/>',
    doplnky: '<circle cx="-22" cy="-168" r="2.4" fill="#ffd166"/><circle cx="22" cy="-168" r="2.4" fill="#ffd166"/>'
  });

  const TATA = clovek({
    id: "rodina-tata", x: 393, y: 524, s: 1.06,
    top: "#5d7fa8", rukav: "#5d7fa8", kalhoty: "#2f3650", boty: "#2a2018",
    topDetail: '<path d="M-23,-120 h46 M-23,-102 h46" stroke="#7c9cc4" stroke-width="2.2"/><path d="M0,-154 v74" stroke="#4a6a92" stroke-width="2"/>',
    pravaRuka: `<path d="M22,-144 q10,22 6,46" fill="none" stroke="#2a2018" stroke-width="14"/>
      <path d="M22,-144 q10,22 6,46" fill="none" stroke="#5d7fa8" stroke-width="10.5"/>
      <circle cx="28" cy="-94" r="6.5" fill="#f2c9a0" stroke="#2a2018" stroke-width="1.6"/>
      <!-- hrnek s čajem -->
      <rect x="23" y="-102" width="13" height="11" rx="2" fill="#f5f0e6" stroke="#2a2018" stroke-width="1.4"/>
      <path d="M36,-99 q5,0 5,4 q0,4 -5,4" fill="none" stroke="#2a2018" stroke-width="1.6"/>`,
    kuze: "#f2c9a0", kuzeStin: "#e0b088", obrys: "#2a2018", oboci: "#2a2018",
    vlasy: '<path d="M-22,-180 q0,-22 22,-22 q22,0 22,22 q-3,-9 -10,-11 q-12,5 -34,0 q-7,2 0,11 Z" fill="#3a2a22" stroke="#2a2018" stroke-width="2"/>',
    doplnky: `<circle cx="-8.5" cy="-177" r="6.4" fill="none" stroke="#2a2018" stroke-width="1.6"/>
      <circle cx="8.5" cy="-177" r="6.4" fill="none" stroke="#2a2018" stroke-width="1.6"/>
      <path d="M-2,-177 h4" stroke="#2a2018" stroke-width="1.6"/>
      <path d="M-5,-163 q5,-3 10,0" fill="none" stroke="#3a2a22" stroke-width="2"/>`
  });

  const BEN = clovek({
    id: "rodina-ben", x: 304, y: 530, s: .93,
    top: "#2ba39b", rukav: "#2ba39b", kalhoty: "#3b4a6b", boty: "#f2f2f2",
    topDetail: '<path d="M-12,-116 q12,10 24,0 v22 h-24 Z" fill="#23857e" stroke="#5a3a2a" stroke-width="1.6"/>',
    pravaRuka: `<path d="M22,-144 q8,20 -2,38" fill="none" stroke="#5a3a2a" stroke-width="14"/>
      <path d="M22,-144 q8,20 -2,38" fill="none" stroke="#2ba39b" stroke-width="10.5"/>
      <circle cx="20" cy="-102" r="6.5" fill="#e6b88c" stroke="#5a3a2a" stroke-width="1.6"/>
      <!-- telefon -->
      <rect x="14" y="-122" width="10" height="17" rx="2" fill="#22254a" stroke="#0e1030" stroke-width="1.2"/>`,
    kuze: "#e6b88c", kuzeStin: "#d4a276",
    vlasy: '<path d="M-22,-182 q2,-20 22,-20 q20,0 22,20 q-12,-6 -22,-6 q-10,0 -22,6 Z" fill="#2a2a3a" stroke="#1a1a28" stroke-width="2"/><path d="M-24,-188 q24,-18 48,0 l-6,6 q-18,-8 -36,0 Z" fill="#ffd166" stroke="#5a3a2a" stroke-width="1.8"/><path d="M12,-186 q20,2 24,8 q-10,2 -24,-2 Z" fill="#e6b84a" stroke="#5a3a2a" stroke-width="1.6"/>',
    doplnky: '<path d="M-7,-165 q7,5 14,-1" fill="none" stroke="#b5503a" stroke-width="2.4"/>'
  });

  const RODINA = `<g id="rodina">${MAMA}${TATA}${BEN}</g>`;

  const postava = document.getElementById("postava");
  if (postava) postava.innerHTML = SPARKY;
  // hlava byla v nižších oknech schovaná pod horní lištou: celou pracovní zónu
  // (stůl, kroužkovka, kamera i postavu) posuneme o kus níž
  const zona = document.getElementById("pracovni-zona");
  if (zona) zona.setAttribute("transform", "translate(-65,-175)");

  const svg = document.querySelector("#mistnost svg");
  if (svg) {
    const kam = svg.querySelector("#rano-tint");
    if (kam) kam.insertAdjacentHTML("beforebegin", RODINA);
    else svg.insertAdjacentHTML("beforeend", RODINA);
  }
})();
