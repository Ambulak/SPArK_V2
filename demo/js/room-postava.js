/* ============================================================
   SPArK — room-postava.js
   Vylepšený pokoj + vymakaná hlavní postava (Sparky) s variantou
   vzhledu kluk (modrá) / holka (růžová) a rodina u dveří.

   Originální room.js zůstává beze změny. Tenhle soubor se načítá
   hned po něm a:
     • vymění vnitřek <g id="postava"> (všechna ID a třídy výrazů
       .oci-tecka, .oci-nadsene, #postava-usmev … zůstávají),
     • nahradí úzké dveře širokými (původní skryje),
     • doplní textury stěny a podlahy, lištu, koberec, rámeček,
       lampičku, parapet … (vše jen dekorace bez ID).
   Barvy postavy řídí CSS proměnné v css/room-vylepseni.css podle
   body[data-vzhled="kluk"|"holka"]. Odebrání souboru z spark.html
   vrátí původní vzhled.
   ============================================================ */
(function () {
  "use strict";

  const KUZE = "#ffd9b3";
  const KUZE_STIN = "#f2bd92";

  /* ---------- Sparky u stolu ---------- */
  const SPARKY = `
    <!-- židle (opěradlo za zády) -->
    <g id="postava-zidle" stroke="#1d2046" stroke-width="2.4" stroke-linejoin="round">
      <rect x="209" y="566" width="92" height="88" rx="22" fill="#3c4170"/>
      <rect x="215" y="572" width="80" height="76" rx="17" fill="#4a5088" stroke="none"/>
      <path d="M218,578 q4,-6 14,-6" fill="none" stroke="#7a82c8" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    </g>
    <!-- židle: sedák, sloupek a kolečkový kříž -->
    <g id="postava-zidle-spodek" stroke="#1d2046" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
      <rect x="251" y="662" width="8" height="112" rx="3" fill="#59609c"/>
      <path d="M255,780 L212,788 M255,780 L298,788 M255,780 L232,796 M255,780 L278,796" fill="none" stroke="#3c4170" stroke-width="5"/>
      <circle cx="212" cy="790" r="4.5" fill="#262a52"/><circle cx="298" cy="790" r="4.5" fill="#262a52"/>
      <circle cx="232" cy="797" r="4.5" fill="#262a52"/><circle cx="278" cy="797" r="4.5" fill="#262a52"/>
      <rect x="216" y="650" width="78" height="16" rx="8" fill="#4a5088"/>
    </g>
    <!-- nohy: lýtka pod stolem, tenisky -->
    <g id="postava-nohy" stroke-linejoin="round" stroke-linecap="round">
      <g id="noha-l">
        <path d="M229,652 h18 l-1,100 h-16 Z" class="m-kalhoty" stroke="#1d2046" stroke-width="2.2"/>
        <path d="M232,700 q6,2 12,0" fill="none" stroke="#1d2046" stroke-width="1.6" opacity=".35"/>
        <path d="M224,752 h24 q6,0 6,8 v8 q0,6 -6,6 h-30 q-6,0 -4,-8 l3,-8 q1,-6 7,-6 Z" fill="#ffffff" stroke="#1d2046" stroke-width="2.2"/>
        <path d="M216,772 h38 v4 q0,3 -3,3 h-32 q-3,0 -3,-3 Z" class="m-podrazka" stroke="#1d2046" stroke-width="1.6"/>
        <path d="M232,758 q6,5 14,0" fill="none" class="m-tkanicka" stroke-width="2.4"/>
      </g>
      <g id="noha-p">
        <path d="M263,652 h18 l1,100 h-16 Z" class="m-kalhoty" stroke="#1d2046" stroke-width="2.2"/>
        <path d="M266,700 q6,2 12,0" fill="none" stroke="#1d2046" stroke-width="1.6" opacity=".35"/>
        <path d="M262,752 h24 q6,0 6,8 v8 q0,6 -6,6 h-30 q-6,0 -4,-8 l3,-8 q1,-6 7,-6 Z" fill="#ffffff" stroke="#1d2046" stroke-width="2.2"/>
        <path d="M256,772 h38 v4 q0,3 -3,3 h-32 q-3,0 -3,-3 Z" class="m-podrazka" stroke="#1d2046" stroke-width="1.6"/>
        <path d="M270,758 q6,5 14,0" fill="none" class="m-tkanicka" stroke-width="2.4"/>
      </g>
    </g>
    <g id="postava-houpani">
    <!-- tělo / mikina -->
    <g id="postava-telo" stroke-linejoin="round" stroke-linecap="round" class="m-obrys">
      <!-- kapuce vzadu -->
      <path d="M227,576 q28,-30 56,0 q-8,-20 -28,-20 q-20,0 -28,20 Z" class="m-sv" stroke-width="2.4"/>
      <!-- trup -->
      <path d="M214,652 q-8,-60 14,-80 q11,-13 27,-13 q16,0 27,13 q22,20 14,80 Z" class="m-mik" stroke-width="2.4"/>
      <!-- stínování vpravo + světlo vlevo -->
      <path d="M270,564 q20,18 14,88 h-14 q4,-62 -14,-88 Z" class="m-tm" stroke="none" opacity=".55"/>
      <path d="M226,584 q-8,28 -4,62 h9 q-4,-34 5,-60 Z" class="m-sv" stroke="none" opacity=".6"/>
      <!-- záhyby -->
      <path d="M236,640 q6,-8 14,-6 M262,646 q8,-6 16,-2" fill="none" class="m-tm-c" stroke-width="2" opacity=".6"/>
      <!-- lem kapuce -->
      <path d="M231,572 q24,22 48,0 l-3,-12 q-21,14 -42,0 Z" class="m-tm" stroke-width="2.2"/>
      <path d="M235,566 q20,12 40,0" fill="none" class="m-sv-c" stroke-width="2.2" opacity=".8"/>
      <!-- šňůrky -->
      <path d="M247,584 q-3,12 -1,23 M263,584 q3,12 1,23" fill="none" stroke="#fffaf0" stroke-width="2.6"/>
      <circle cx="246" cy="608" r="2.8" fill="#fffaf0" stroke-width="1.4"/>
      <circle cx="264" cy="608" r="2.8" fill="#fffaf0" stroke-width="1.4"/>
      <!-- hvězda na hrudi -->
      <path d="M255,592 l2.7,5.6 6,.8 -4.4,4.2 1,6 -5.3,-2.9 -5.3,2.9 1,-6 -4.4,-4.2 6,-.8 Z"
            fill="#ffd166" stroke="#d99a00" stroke-width="1.4"/>
      <!-- kapsa -->
      <path d="M234,624 q21,11 42,0 l3,26 h-48 Z" class="m-kapsa" stroke-width="2"/>
      <path d="M236,627 q19,9 38,0" fill="none" stroke="#fff" stroke-width="1.6" opacity=".35"/>
      <!-- paže k klávesnici -->
      <path d="M223,596 q-17,20 -5,44" fill="none" class="m-obrys-c" stroke-width="20"/>
      <path d="M287,596 q17,20 5,44" fill="none" class="m-obrys-c" stroke-width="20"/>
      <path d="M223,596 q-17,20 -5,44" fill="none" class="m-mik-c" stroke-width="15.6"/>
      <path d="M287,596 q17,20 5,44" fill="none" class="m-mik-c" stroke-width="15.6"/>
      <path d="M216,600 q-8,16 -2,32" fill="none" class="m-sv-c" stroke-width="3.4" opacity=".7" stroke-linecap="round"/>
      <!-- manžety + ruce na klávesnici -->
      <path d="M208,634 q10,8 21,2 l1,8 q-11,6 -23,-1 Z" class="m-tm" stroke-width="2"/>
      <path d="M302,634 q-10,8 -21,2 l-1,8 q11,6 23,-1 Z" class="m-tm" stroke-width="2"/>
      <g fill="${KUZE}" stroke-width="1.8">
        <path d="M212,644 q-3,-6 4,-7 q12,-1 20,1 q6,1 5,7 q-2,7 -14,7 q-13,0 -15,-8 Z"/>
        <path d="M298,644 q3,-6 -4,-7 q-12,-1 -20,1 q-6,1 -5,7 q2,7 14,7 q13,0 15,-8 Z"/>
      </g>
      <path d="M220,646 v4 M226,646 v4 M232,645 v4 M278,645 v4 M284,646 v4 M290,646 v4" fill="none" stroke="#d99a73" stroke-width="1.4"/>
    </g>
    <!-- krk -->
    <path d="M246,538 h18 v28 q-9,8 -18,0 Z" fill="${KUZE_STIN}" class="vl-obrys" stroke-width="2" stroke-linejoin="round"/>
    <!-- hlava -->
    <g id="postava-hlava" stroke-linejoin="round" stroke-linecap="round">
      <g transform="translate(0,8)">
      <!-- holka: culíky (za hlavou) -->
      <g class="jen-holka vl-obrys-g" stroke-width="2.4">
        <path d="M223,494 C198,490 184,520 191,556 C198,566 210,562 214,552 C220,534 226,518 226,510 Z" class="v-vlasy"/>
        <path d="M287,494 C312,490 326,520 319,556 C312,566 300,562 296,552 C290,534 284,518 284,510 Z" class="v-vlasy"/>
        <path d="M199,512 q-3,22 4,40 M311,512 q3,22 -4,40" fill="none" class="v-vlasy-sv-c" stroke-width="3" opacity=".7"/>
      </g>
      <!-- vlasy vzadu -->
      <path d="M217,510 C212,470 234,450 255,450 C276,450 298,470 293,510 Z" class="v-vlasy vl-obrys" stroke-width="2.4"/>
      <!-- holka: delší vlasy za ramena -->
      <path class="jen-holka v-vlasy vl-obrys" stroke-width="2.4" d="M217,500 C210,530 214,556 226,560 C228,540 230,520 234,508 Z M293,500 C300,530 296,556 284,560 C282,540 280,520 276,508 Z"/>
      <!-- uši -->
      <circle cx="221" cy="514" r="8.5" fill="${KUZE}" class="vl-obrys" stroke-width="2"/>
      <circle cx="289" cy="514" r="8.5" fill="${KUZE}" class="vl-obrys" stroke-width="2"/>
      <path d="M219,512 q3,2 1,6 M291,512 q-3,2 -1,6" fill="none" stroke="#e0a577" stroke-width="1.6"/>
      <!-- holka: náušnice -->
      <circle class="jen-holka" cx="221" cy="524" r="2.6" fill="#ffd166" stroke="#d99a00" stroke-width="1"/>
      <circle class="jen-holka" cx="289" cy="524" r="2.6" fill="#ffd166" stroke="#d99a00" stroke-width="1"/>
      <!-- obličej -->
      <ellipse cx="255" cy="513" rx="34" ry="32" fill="${KUZE}" class="vl-obrys" stroke-width="2.4"/>
      <path d="M226,526 q29,30 58,0 q-4,22 -29,22 q-25,0 -29,-22 Z" fill="${KUZE_STIN}" opacity=".55" stroke="none"/>
      <path d="M278,498 q8,8 6,22" fill="none" stroke="#f2bd92" stroke-width="3" opacity=".6"/>
      <!-- čelo a vlasy -->
      <path d="M221,508 C219,486 233,472 255,472 C277,472 291,486 289,508 C284,498 277,492 268,490 C260,498 247,497 240,490 C232,494 225,500 221,508 Z"
            class="v-vlasy vl-obrys" stroke-width="2.4"/>
      <!-- kluk: ohnivý střapec -->
      <g class="jen-kluk vl-obrys">
        <path d="M232,476 l-10,-20 17,11 Z" class="v-vlasy" stroke-width="2.2"/>
        <path d="M250,471 l2,-27 12,22 Z" class="v-vlasy" stroke-width="2.2"/>
        <path d="M270,472 l15,-19 1,22 Z" class="v-vlasy" stroke-width="2.2"/>
        <path d="M243,468 q3,-12 8,-20" fill="none" class="v-vlasy-sv-c" stroke-width="2.4" opacity=".9"/>
      </g>
      <!-- holka: ofina + pěšinka -->
      <g class="jen-holka vl-obrys">
        <path d="M222,510 C217,484 235,466 258,468 C281,468 294,486 288,510 C284,500 280,494 274,490 C268,500 258,498 252,484 C244,496 232,500 222,510 Z" class="v-vlasy" stroke-width="2.4"/>
        <path d="M258,468 q-6,10 -4,18" fill="none" stroke-width="1.8"/>
      </g>
      <path d="M238,481 q10,-9 22,-9" fill="none" class="v-vlasy-sv-c" stroke-width="3.2"/>
      <!-- holka: mašle -->
      <g class="jen-holka" stroke="#8a1c52" stroke-width="2" stroke-linejoin="round">
        <path d="M281,478 l-17,-9 l1,20 Z" class="b-masle"/>
        <path d="M281,478 l17,-9 l-1,20 Z" class="b-masle"/>
        <circle cx="281" cy="478" r="4.4" class="b-masle-tm"/>
      </g>
      <!-- holka: gumičky na culících -->
      <circle class="jen-holka" cx="222" cy="498" r="4.4" fill="#ff6fb1" stroke="#8a1c52" stroke-width="1.6"/>
      <circle class="jen-holka" cx="288" cy="498" r="4.4" fill="#ff6fb1" stroke="#8a1c52" stroke-width="1.6"/>
      <!-- obličej -->
      <g id="postava-oci">
        <g class="oci-tecka">
          <ellipse cx="242" cy="512" rx="7" ry="8" fill="#ffffff" stroke="#2d3250" stroke-width="1.6"/>
          <ellipse cx="268" cy="512" rx="7" ry="8" fill="#ffffff" stroke="#2d3250" stroke-width="1.6"/>
          <circle cx="243" cy="513" r="5" class="b-iris"/>
          <circle cx="267" cy="513" r="5" class="b-iris"/>
          <circle cx="243" cy="513" r="2.8" fill="#1c2040"/>
          <circle cx="267" cy="513" r="2.8" fill="#1c2040"/>
          <circle cx="244.8" cy="510.8" r="1.7" fill="#ffffff"/>
          <circle cx="268.8" cy="510.8" r="1.7" fill="#ffffff"/>
          <g class="jen-holka" fill="none" stroke="#2d3250" stroke-width="2" stroke-linecap="round">
            <path d="M235,508 q7,-6 14,-1 M233,510 l-3,-3 M236,506 l-2,-4"/>
            <path d="M261,507 q7,-5 14,1 M277,510 l3,-3 M274,506 l2,-4"/>
          </g>
        </g>
        <g class="oci-pulmesic">
          <path d="M235,513 q7,6 14,0" fill="none" stroke="#2d3250" stroke-width="2.8"/>
          <path d="M261,513 q7,6 14,0" fill="none" stroke="#2d3250" stroke-width="2.8"/>
        </g>
        <g class="oci-nadsene">
          <ellipse cx="242" cy="512" rx="8" ry="9" fill="#ffffff" stroke="#2d3250" stroke-width="1.6"/>
          <ellipse cx="268" cy="512" rx="8" ry="9" fill="#ffffff" stroke="#2d3250" stroke-width="1.6"/>
          <circle cx="243" cy="513" r="6.4" class="b-iris"/>
          <circle cx="267" cy="513" r="6.4" class="b-iris"/>
          <circle cx="243" cy="513" r="3.4" fill="#1c2040"/>
          <circle cx="267" cy="513" r="3.4" fill="#1c2040"/>
          <circle cx="240.8" cy="510" r="2.5" fill="#ffffff"/>
          <circle cx="264.8" cy="510" r="2.5" fill="#ffffff"/>
          <circle cx="245.6" cy="516" r="1.2" fill="#ffffff" opacity=".9"/>
          <circle cx="269.6" cy="516" r="1.2" fill="#ffffff" opacity=".9"/>
          <g class="jen-holka" fill="none" stroke="#2d3250" stroke-width="2" stroke-linecap="round">
            <path d="M233,506 q9,-8 18,-1 M232,508 l-3,-3 M235,503 l-2,-4"/>
            <path d="M259,505 q9,-7 18,1 M278,508 l3,-3 M275,503 l2,-4"/>
          </g>
        </g>
        <g class="oci-prekwap">
          <ellipse cx="242" cy="512" rx="8.5" ry="9.5" fill="#ffffff" stroke="#2d3250" stroke-width="1.6"/>
          <ellipse cx="268" cy="512" rx="8.5" ry="9.5" fill="#ffffff" stroke="#2d3250" stroke-width="1.6"/>
          <circle cx="242" cy="513" r="3.4" class="b-iris"/>
          <circle cx="268" cy="513" r="3.4" class="b-iris"/>
          <circle cx="242" cy="513" r="2" fill="#1c2040"/>
          <circle cx="268" cy="513" r="2" fill="#1c2040"/>
          <g class="jen-holka" fill="none" stroke="#2d3250" stroke-width="2" stroke-linecap="round">
            <path d="M233,505 q9,-8 18,0 M232,507 l-3,-3"/>
            <path d="M259,505 q9,-8 18,0 M278,507 l3,-3"/>
          </g>
        </g>
      </g>
      <!-- obočí -->
      <g id="postava-oboci" fill="none" class="v-oboci-c" stroke-width="3" stroke-linecap="round">
        <g class="oboci-vychodni">
          <path d="M234,500 q8,-5 15,-1"/><path d="M261,499 q7,-4 15,1"/>
        </g>
        <g class="oboci-hore">
          <path d="M234,495 q8,-7 15,-3"/><path d="M261,492 q7,-4 15,3"/>
        </g>
      </g>
      <!-- tváře a nos -->
      <circle cx="233" cy="526" r="5.8" class="b-tvare"/>
      <circle cx="277" cy="526" r="5.8" class="b-tvare"/>
      <path d="M229,524 l3,-2 M232,527 l3,-2 M281,524 l-3,-2 M278,527 l-3,-2" fill="none" stroke="#fff" stroke-width="1.1" opacity=".45"/>
      <path d="M252,520 q3,4 6,0" fill="none" stroke="#d99a73" stroke-width="2" stroke-linecap="round"/>
      <!-- pusa -->
      <path id="postava-usmev" d="M246,530 q9,8 18,0" fill="none" class="b-usta" stroke-width="2.8" stroke-linecap="round"/>
      <path id="postava-chmouc" d="M247,535 q8,-7 16,0" fill="none" class="b-usta" stroke-width="2.8" stroke-linecap="round"/>
      <path id="postava-smich" d="M243,527 q12,16 24,0 Z" fill="#a63d3d" class="b-usta" stroke-width="2.4"/>
      <ellipse id="postava-oceko" cx="255" cy="533" rx="3.6" ry="4.6" fill="#a63d3d" class="b-usta" stroke-width="2"/>
      <!-- unavený -->
      <g class="oci-unaveny" fill="none" stroke="#2d3250" stroke-width="3" stroke-linecap="round">
        <path d="M235,514 q7,5 14,0"/><path d="M261,514 q7,5 14,0"/>
      </g>
      <g class="vrecka-unaveny" fill="none" stroke="#e08f8f" stroke-width="2" stroke-linecap="round" opacity=".9">
        <path d="M236,523 q6,3 12,0"/><path d="M262,523 q6,3 12,0"/>
      </g>
      <g class="oboci-rozhodne v-oboci-c" fill="none" stroke-width="3.2" stroke-linecap="round">
        <path d="M233,498 q8,0 16,5"/><path d="M261,503 q8,-5 16,-5"/>
      </g>
      <path class="pusa-rovna b-usta" d="M247,532 q8,2 16,0" fill="none" stroke-width="2.8" stroke-linecap="round"/>
      <path class="pusa-sirdko b-usta" d="M246,531 q9,5 17,-3" fill="none" stroke-width="2.8" stroke-linecap="round"/>
      <!-- hvězdička ve vlasech (blikání řídí CSS) -->
      <path id="postava-hvezdicka" d="M229,484 l2.8,5.6 6.1,.9 -4.4,4.3 1,6.1 -5.5,-2.9 -5.5,2.9 1,-6.1 -4.4,-4.3 6.1,-.9 Z"
            fill="#ffd166" stroke="#d99a00" stroke-width="1.4"/>
      </g>
    </g>
    <!-- jiskry (react) -->
    <g id="postava-jiskry">
      <path d="M204,478 l4,9 9,1 -6,6 1,9 -8,-4 -8,4 1,-9 -6,-6 9,-1 Z" fill="#ffd166"/>
      <path d="M302,492 l3,7 7,1 -5,5 1,7 -6,-3 -6,3 1,-7 -5,-5 7,-1 Z" fill="#ff8fa3"/>
    </g>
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
    id: "rodina-mama", x: 355, y: 524, s: 1,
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
    id: "rodina-tata", x: 392, y: 524, s: 1.06,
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
    id: "rodina-ben", x: 318, y: 530, s: .93,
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


  /* ---------- vylepšení pokoje (jen dekorace, žádná nová ID kromě #dvere-nove) ---------- */
  const DEFS = `
    <defs>
      <linearGradient id="rv-drevo" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#c58a58"/><stop offset=".5" stop-color="#b9774a"/><stop offset="1" stop-color="#a8683f"/>
      </linearGradient>
      <linearGradient id="rv-ram" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#8a5532"/><stop offset=".5" stop-color="#6e4325"/><stop offset="1" stop-color="#5a3519"/>
      </linearGradient>
      <linearGradient id="rv-podlaha-svit" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff2c8" stop-opacity=".28"/><stop offset="1" stop-color="#fff2c8" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="rv-stin-dveri" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#000" stop-opacity=".32"/><stop offset="1" stop-color="#000" stop-opacity="0"/>
      </linearGradient>
      <pattern id="rv-pruhy" width="44" height="40" patternUnits="userSpaceOnUse">
        <rect width="22" height="40" fill="#fff" opacity=".07"/>
        <circle cx="33" cy="20" r="2" fill="#fff" opacity=".12"/>
        <circle cx="11" cy="20" r="1.4" fill="#2a6ea0" opacity=".12"/>
      </pattern>
      <pattern id="rv-prkna" width="86" height="72" patternUnits="userSpaceOnUse">
        <path d="M0,18 q20,-4 40,0 t46,0 M0,50 q24,5 46,0 t40,0" fill="none" stroke="#a97a45" stroke-width="1.4" opacity=".35"/>
        <path d="M14,36 q10,3 20,0 M58,6 q8,-3 18,0" fill="none" stroke="#fff3d6" stroke-width="1.2" opacity=".28"/>
      </pattern>
    </defs>`;

  // textura zdi (hned za základní zeď, pod vším ostatním)
  const ZED_TEXTURA = `
    <g class="rv-dek" pointer-events="none">
      <rect x="0" y="0" width="430" height="516" fill="url(#rv-pruhy)"/>
      <rect x="0" y="0" width="430" height="516" fill="url(#rv-podlaha-svit)" opacity=".5"/>
    </g>`;

  // obložení spodní části zdi + lišta
  const OBLOZENI = `
    <g class="rv-dek" pointer-events="none">
      <g fill="none" stroke="#7fbbe8" stroke-width="2" opacity=".75">
        <rect x="10" y="530" width="76" height="40" rx="3"/><rect x="98" y="530" width="76" height="40" rx="3"/>
        <rect x="186" y="530" width="76" height="40" rx="3"/><rect x="274" y="530" width="76" height="40" rx="3"/>
        <rect x="362" y="530" width="64" height="40" rx="3"/>
      </g>
      <g fill="none" stroke="#2f6a98" stroke-width="2" opacity=".5">
        <path d="M12,570 h72 M100,570 h72 M188,570 h72 M276,570 h72 M364,570 h60"/>
      </g>
      <rect x="0" y="514" width="430" height="5" fill="#8cc8ee" opacity=".7"/>
      <rect x="0" y="568" width="430" height="12" fill="#e9f4fb"/>
      <rect x="0" y="568" width="430" height="3" fill="#ffffff"/>
      <rect x="0" y="577" width="430" height="3" fill="#000" opacity=".14"/>
    </g>`;

  // nové široké dveře (původní se schovají)
  const DVERE = `
    <g id="dvere-nove" transform="translate(-4 44)">
      <!-- stín zdi kolem a otvor -->
      <rect x="274" y="284" width="156" height="262" rx="8" fill="#2a6ea0" opacity=".28"/>
      <!-- rám -->
      <rect x="280" y="278" width="150" height="262" rx="8" fill="url(#rv-ram)" stroke="#43260f" stroke-width="2.5"/>
      <rect x="286" y="284" width="138" height="256" rx="5" fill="none" stroke="#a7714a" stroke-width="2" opacity=".7"/>
      <!-- nadsvětlík -->
      <rect x="296" y="290" width="118" height="12" rx="3" fill="#8fd3f4" stroke="#43260f" stroke-width="1.6"/>
      <path d="M302,292 l14,8 M330,292 l14,8" stroke="#fff" stroke-width="2" opacity=".6"/>
      <!-- křídlo -->
      <rect x="294" y="306" width="122" height="234" rx="3" fill="url(#rv-drevo)" stroke="#4a2a12" stroke-width="2.4"/>
      <!-- horní panely -->
      <g stroke="#4a2a12" stroke-width="1.8">
        <rect x="304" y="316" width="46" height="84" rx="4" fill="#a8693f"/>
        <rect x="360" y="316" width="46" height="84" rx="4" fill="#a8693f"/>
        <rect x="304" y="412" width="46" height="112" rx="4" fill="#a8693f"/>
        <rect x="360" y="412" width="46" height="112" rx="4" fill="#a8693f"/>
      </g>
      <g fill="none" stroke="#d9a070" stroke-width="2" opacity=".7">
        <path d="M306,398 V318 H348 M362,398 V318 H404 M306,522 V414 H348 M362,522 V414 H404"/>
      </g>
      <g fill="none" stroke="#6e4020" stroke-width="2" opacity=".6">
        <rect x="312" y="324" width="30" height="68" rx="3"/><rect x="368" y="324" width="30" height="68" rx="3"/>
        <rect x="312" y="420" width="30" height="96" rx="3"/><rect x="368" y="420" width="30" height="96" rx="3"/>
      </g>
      <!-- klika s štítkem -->
      <rect x="396" y="402" width="9" height="30" rx="4" fill="#e8b52a" stroke="#8a6a10" stroke-width="1.6"/>
      <circle cx="400" cy="412" r="4.4" fill="#ffd166" stroke="#8a6a10" stroke-width="1.4"/>
      <rect x="394" y="418" width="14" height="5" rx="2.5" fill="#ffd166" stroke="#8a6a10" stroke-width="1.2"/>
      <!-- panty -->
      <g fill="#6e4325" stroke="#43260f" stroke-width="1.2">
        <rect x="295" y="330" width="5" height="12" rx="2"/><rect x="295" y="474" width="5" height="12" rx="2"/>
      </g>
      <!-- stín pod dveřmi + práh -->
      <rect x="284" y="534" width="142" height="7" rx="2" fill="#5a3519"/>
      <rect x="284" y="534" width="142" height="2" fill="#a7714a"/>
      <rect x="274" y="284" width="14" height="256" fill="url(#rv-stin-dveri)"/>
    </g>
    <!-- rohožka -->
    <g class="rv-dek" transform="translate(0 44)">
      <ellipse cx="357" cy="548" rx="76" ry="9" fill="#000" opacity=".16"/>
      <rect x="288" y="530" width="138" height="22" rx="7" fill="#d1664a" stroke="#8f3a24" stroke-width="2"/>
      <rect x="294" y="535" width="126" height="12" rx="4" fill="none" stroke="#ffe0b8" stroke-width="1.6" stroke-dasharray="6 4"/>
      <text x="357" y="545" text-anchor="middle" font-size="9.5" font-weight="800" letter-spacing="2" fill="#fff4dc" font-family="Segoe UI, system-ui, sans-serif">VÍTEJ</text>
    </g>`;

  // dekorace na zdi mezi postavou a dveřmi, police, parapet
  const ZED_DEKOR = `
    <g class="rv-dek" pointer-events="none">
      <!-- stín pod policí -->
      <rect x="236" y="258" width="178" height="16" rx="6" fill="#000" opacity=".12"/>
      <!-- lampička na polici -->
      <g>
        <rect x="392" y="243" width="12" height="5" rx="2" fill="#3a3f5c"/>
        <rect x="397" y="228" width="2.6" height="16" fill="#3a3f5c"/>
        <path d="M388,229 l6,-14 h10 l6,14 Z" fill="#ffd166" stroke="#e8b52a" stroke-width="1.6"/>
        <ellipse cx="398" cy="232" rx="14" ry="5" fill="#fff3b0" opacity=".45"/>
      </g>
      <!-- rámeček s fotkou -->
      <g transform="translate(-6 0) rotate(-3 252 304)">
        <rect x="232" y="284" width="42" height="48" rx="3" fill="#fff6e8" stroke="#8a5532" stroke-width="3.4"/>
        <rect x="238" y="290" width="30" height="36" rx="1.5" fill="#bfe6fb"/>
        <path d="M238,326 l9,-12 8,8 6,-6 7,10 Z" fill="#57cc99"/>
        <circle cx="260" cy="299" r="4" fill="#ffd166"/>
        <rect x="231" y="283" width="44" height="3" fill="#fff" opacity=".18"/>
      </g>
      <!-- neonová hvězda -->
      <g transform="translate(186 244)" fill="none" stroke-linejoin="round">
        <path d="M0,-14 l4.4,9.2 10,1.3 -7.3,7 1.8,10 -8.9,-4.8 -8.9,4.8 1.8,-10 -7.3,-7 10,-1.3 Z" stroke="#ffd166" stroke-width="3" opacity=".95"/>
        <path d="M0,-14 l4.4,9.2 10,1.3 -7.3,7 1.8,10 -8.9,-4.8 -8.9,4.8 1.8,-10 -7.3,-7 10,-1.3 Z" stroke="#fff6c8" stroke-width="1.2"/>
        <circle r="22" fill="#ffd166" stroke="none" opacity=".1"/>
      </g>
      <!-- parapet s kaktusem a knihou -->
      <rect x="12" y="274" width="152" height="9" rx="3" fill="#c58a58" stroke="#8a5532" stroke-width="1.6"/>
      <rect x="18" y="283" width="140" height="4" fill="#000" opacity=".12"/>
      <g>
        <rect x="76" y="258" width="22" height="16" rx="3" fill="#e07a5f" stroke="#b9553d" stroke-width="1.4"/>
        <rect x="80" y="236" width="14" height="24" rx="7" fill="#43b581" stroke="#2d8a5e" stroke-width="1.4"/>
        <path d="M80,246 q-9,0 -9,-8 v-4 q0,-4 4,-4 q4,0 4,4 v6 M94,244 q9,0 9,-7 q0,-5 -4,-5 q-4,0 -4,5" fill="none" stroke="#2d8a5e" stroke-width="5.4" stroke-linecap="round"/>
        <path d="M80,246 q-9,0 -9,-8 v-4 q0,-4 4,-4 q4,0 4,4 v6 M94,244 q9,0 9,-7 q0,-5 -4,-5 q-4,0 -4,5" fill="none" stroke="#43b581" stroke-width="3" stroke-linecap="round"/>
        <circle cx="87" cy="238" r="2.6" fill="#ff8fa3"/>
        <rect x="112" y="266" width="30" height="8" rx="2" fill="#6c63ff"/>
        <rect x="116" y="259" width="26" height="7" rx="2" fill="#ff6b6b"/>
      </g>
    </g>`;

  // světelná stopa z okna na podlaze + prkna
  const PODLAHA_TEXTURA = `
    <g class="rv-dek" pointer-events="none">
      <rect x="0" y="580" width="430" height="352" fill="url(#rv-prkna)"/>
      <rect x="0" y="590" width="430" height="60" fill="#000" opacity=".06"/>
      <path d="M40,590 L150,590 L262,780 L110,780 Z" fill="#fff6d0" opacity=".13"/>
      <path d="M170,590 L205,590 L300,780 L262,780 Z" fill="#fff6d0" opacity=".08"/>
    </g>`;

  // dozdobení původního koberce: lem, třásně, vzor
  const KOBEREC = `
    <g class="rv-dek" pointer-events="none">
      <ellipse cx="212" cy="806" rx="162" ry="70" fill="none" stroke="#fff" stroke-width="2.4" stroke-dasharray="3 7" opacity=".7"/>
      <ellipse cx="212" cy="806" rx="120" ry="48" fill="none" stroke="#ffd2dc" stroke-width="2.2" opacity=".8"/>
      <ellipse cx="212" cy="806" rx="76" ry="30" fill="#ffb3c4" opacity=".55"/>
      <path d="M212,788 l5,10 11,1.4 -8,7.6 2,11 -10,-5.4 -10,5.4 2,-11 -8,-7.6 11,-1.4 Z" fill="#ffd166" opacity=".9"/>
      <path d="M44,788 q-6,10 0,20 M38,806 q-5,8 0,16 M380,788 q6,10 0,20 M386,806 q5,8 0,16" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>
    </g>`;

  /* ---------- sestavení ---------- */
  const postava = document.getElementById("postava");
  if (postava) postava.innerHTML = SPARKY;
  // hlava byla v nižších oknech schovaná pod horní lištou: celou pracovní zónu
  // (stůl, kroužkovka, kamera i postavu) posuneme o kus níž
  const zona = document.getElementById("pracovni-zona");
  if (zona) zona.setAttribute("transform", "translate(-65,-175)");


  // při interakci (volba, dok, menu, telefon) se Sparky chvíli houpe ze strany na stranu
  (function () {
    let t = null;
    document.addEventListener("click", (e) => {
      if (!e.target.closest || !e.target.closest("#panel button, #dock button, #menu button, #btn-dalsi")) return;
      const m = document.getElementById("mistnost");
      if (!m) return;
      m.classList.remove("houpe");
      void m.offsetWidth;
      m.classList.add("houpe");
      clearTimeout(t);
      t = setTimeout(() => m.classList.remove("houpe"), 2600);
    }, true);
  })();

  const svg = document.querySelector("#mistnost svg");
  if (svg) {
    const zed = svg.querySelector('rect[fill="url(#g-stena)"]');
    const podlaha = svg.querySelector('rect[fill="url(#g-podlaha)"]');
    const lista = svg.querySelector('rect[fill="#3d7ba8"]');
    const dvereRect = svg.querySelector('rect[x="348"][y="306"]');
    const dvereG = dvereRect && dvereRect.parentNode;
    const kobStr = svg.querySelector('ellipse[rx="146"][ry="62"]');
    const kam = svg.querySelector("#rano-tint");

    svg.insertAdjacentHTML("afterbegin", DEFS);
    if (zed) zed.insertAdjacentHTML("afterend", ZED_TEXTURA);
    if (lista) lista.insertAdjacentHTML("afterend", OBLOZENI);
    if (dvereG) {
      dvereG.style.display = "none";
      dvereG.insertAdjacentHTML("afterend", ZED_DEKOR + DVERE);
    }
    if (podlaha) {
      // textura podlahy hned za podlahou; kolem podlahových čar ji přebije obložení níž
      const cary = podlaha.nextElementSibling;
      (cary && cary.nextElementSibling ? cary.nextElementSibling : podlaha).insertAdjacentHTML("afterend", PODLAHA_TEXTURA);
    }
    if (kobStr) kobStr.insertAdjacentHTML("afterend", KOBEREC);

    if (kam) kam.insertAdjacentHTML("beforebegin", RODINA);
    else svg.insertAdjacentHTML("beforeend", RODINA);
  }
})();
