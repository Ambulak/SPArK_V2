/* ============================================================
   Vlogger Go Life — demo
   Místnost: inline SVG diorama ( pohled mírně shora zepředu ).
   Vlastní člen týmu C (viz UKOLY-TYM.md).
   Animace řídí css/style.css přes ID: #postava, #postava-hlava,
   #postava-oci, #postava-jiskry, #monitor-displej,
   #kruzovkova-svetla, #kocka-ocas.
   ============================================================ */
(function () {
  "use strict";

  const SVG = `
<svg viewBox="0 0 430 932" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g-stena" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8fd3f4"/>
      <stop offset="1" stop-color="#62b0e0"/>
    </linearGradient>
    <linearGradient id="g-podlaha" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e8b878"/>
      <stop offset="1" stop-color="#d9a463"/>
    </linearGradient>
    <radialGradient id="g-svetlo" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g-monitor" cx="0.5" cy="0.5" r="0.6">
      <stop offset="0" stop-color="#aef4ff"/>
      <stop offset="1" stop-color="#59c9e8"/>
    </radialGradient>
    <linearGradient id="g-nebe-den" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9fd8ff"/>
      <stop offset="1" stop-color="#cdeffd"/>
    </linearGradient>
    <linearGradient id="g-nebe-vecer" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3b3f77"/>
      <stop offset="0.55" stop-color="#b4577a"/>
      <stop offset="1" stop-color="#f2a15d"/>
    </linearGradient>
    <!-- ráno (člen 1, fáze 2): teplé svítání + paprsek + tint -->
    <linearGradient id="g-nebe-rano" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffd9a0"/>
      <stop offset="1" stop-color="#cdeffd"/>
    </linearGradient>
    <linearGradient id="g-paprspek" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff6d8" stop-opacity="0.65"/>
      <stop offset="1" stop-color="#fff6d8" stop-opacity="0.05"/>
    </linearGradient>
    <linearGradient id="g-rano-tint" x1="0" y1="0" x2="0.6" y2="1">
      <stop offset="0" stop-color="#ffbe64" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#ffbe64" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="c-okno">
      <rect x="32" y="88" width="110" height="176" rx="6"/>
    </clipPath>
  </defs>

  <!-- ===== ZEĎ ===== -->
  <rect x="0" y="0" width="430" height="580" fill="url(#g-stena)"/>
  <rect x="0" y="520" width="430" height="60" fill="#4a90c2"/>
  <rect x="0" y="516" width="430" height="6" fill="#3d7ba8"/>
  <ellipse cx="215" cy="-30" rx="240" ry="150" fill="url(#g-svetlo)"/>

  <!-- světelná šňůra -->
  <path d="M0,26 Q108,58 215,30 Q322,4 430,34" fill="none" stroke="#3d5a80" stroke-width="2.5"/>
  <g>
    <circle cx="42"  cy="40" r="6" fill="#ffd166"/><circle cx="42"  cy="40" r="11" fill="#ffd166" opacity="0.25"/>
    <circle cx="105" cy="48" r="6" fill="#ff6b6b"/><circle cx="105" cy="48" r="11" fill="#ff6b6b" opacity="0.25"/>
    <circle cx="163" cy="42" r="6" fill="#6ee7b7"/><circle cx="163" cy="42" r="11" fill="#6ee7b7" opacity="0.25"/>
    <circle cx="228" cy="27" r="6" fill="#a78bfa"/><circle cx="228" cy="27" r="11" fill="#a78bfa" opacity="0.25"/>
    <circle cx="292" cy="20" r="6" fill="#ffd166"/><circle cx="292" cy="20" r="11" fill="#ffd166" opacity="0.25"/>
    <circle cx="356" cy="24" r="6" fill="#6ee7b7"/><circle cx="356" cy="24" r="11" fill="#6ee7b7" opacity="0.25"/>
    <circle cx="410" cy="33" r="6" fill="#ff6b6b"/><circle cx="410" cy="33" r="11" fill="#ff6b6b" opacity="0.25"/>
  </g>
  <!-- večerní žár světłek (viditelný jen po setmění) -->
  <g id="svetlky-zari">
    <circle cx="42"  cy="40" r="16" fill="#ffd166" opacity="0.35"/>
    <circle cx="105" cy="48" r="16" fill="#ff6b6b" opacity="0.35"/>
    <circle cx="163" cy="42" r="16" fill="#6ee7b7" opacity="0.35"/>
    <circle cx="228" cy="27" r="16" fill="#a78bfa" opacity="0.35"/>
    <circle cx="292" cy="20" r="16" fill="#ffd166" opacity="0.35"/>
    <circle cx="356" cy="24" r="16" fill="#6ee7b7" opacity="0.35"/>
    <circle cx="410" cy="33" r="16" fill="#ff6b6b" opacity="0.35"/>
  </g>

  <!-- okno (den/večerřídí CSS třída .vecer na #mistnost) -->
  <g>
    <rect x="22" y="78" width="130" height="196" rx="10" fill="#ffffff"/>
    <g clip-path="url(#c-okno)">
      <rect id="okno-nebe-den" x="32" y="88" width="110" height="176" fill="url(#g-nebe-den)"/>
      <rect id="okno-nebe-vecer" x="32" y="88" width="110" height="176" fill="url(#g-nebe-vecer)"/>
      <!-- ráno (řídí CSS třída .rano na #mistnost) -->
      <rect id="okno-nebe-rano" x="32" y="88" width="110" height="176" fill="url(#g-nebe-rano)"/>
      <!-- den: slunce + mraky -->
      <g id="okno-den">
        <circle cx="118" cy="118" r="24" fill="#ffd166" opacity="0.3"/>
        <circle cx="118" cy="118" r="17" fill="#ffd166"/>
        <g fill="#ffffff" opacity="0.95">
          <ellipse cx="60" cy="140" rx="20" ry="9"/>
          <ellipse cx="76" cy="134" rx="14" ry="8"/>
          <ellipse cx="92" cy="200" rx="17" ry="8"/>
          <ellipse cx="78" cy="196" rx="11" ry="6"/>
        </g>
      </g>
      <!-- večer: měsíc + hvězdy -->
      <g id="okno-mesic">
        <circle cx="112" cy="124" r="15" fill="#ffe9a8"/>
        <circle cx="107" cy="120" r="3" fill="#f0d98e"/>
        <circle cx="117" cy="130" r="2.2" fill="#f0d98e"/>
        <g class="hvezdy-okno" fill="#ffffff" opacity="0.9">
          <circle cx="52" cy="110" r="1.8"/>
          <circle cx="70" cy="132" r="1.4"/>
          <circle cx="58" cy="162" r="1.6"/>
          <circle cx="86" cy="104" r="1.3"/>
          <circle cx="96" cy="152" r="1.5"/>
          <circle cx="46" cy="188" r="1.4"/>
          <circle cx="126" cy="170" r="1.5"/>
        </g>
      </g>
    </g>
    <rect x="83" y="88" width="8" height="176" fill="#ffffff"/>
    <rect x="32" y="170" width="110" height="8" fill="#ffffff"/>
    <!-- záclony -->
    <path d="M14,72 Q34,150 20,282 L36,282 Q46,160 38,72 Z" fill="#ff8fa3"/>
    <path d="M160,72 Q140,150 154,282 L138,282 Q128,160 136,72 Z" fill="#ff8fa3"/>
    <rect x="10" y="66" width="154" height="10" rx="5" fill="#e05c7a"/>
  </g>

  <!-- plakáty (klikací — člen 3) -->
  <g id="plakaty">
    <rect x="248" y="66" width="72" height="92" rx="6" fill="#ffd93d" stroke="#e8b52a" stroke-width="3"/>
    <path d="M284,86 l7,15 16,2 -12,11 3,16 -14,-8 -14,8 3,-16 -12,-11 16,-2 Z" fill="#ff7a00"/>
    <rect x="336" y="94" width="68" height="92" rx="6" fill="#ff6b6b" stroke="#e05555" stroke-width="3"/>
    <path d="M376,110 l-14,26 h10 l-6,24 18,-28 h-11 l8,-22 Z" fill="#fff3b0"/>
  </g>

  <!-- police -->
  <g>
    <rect x="236" y="248" width="178" height="10" rx="4" fill="#b07a4f"/>
    <rect x="244" y="258" width="8" height="14" fill="#96653e"/>
    <rect x="398" y="258" width="8" height="14" fill="#96653e"/>
    <!-- květináč -->
    <rect x="252" y="228" width="24" height="20" rx="4" fill="#e07a5f"/>
    <circle cx="258" cy="222" r="8" fill="#57cc99"/>
    <circle cx="270" cy="220" r="9" fill="#43b581"/>
    <circle cx="264" cy="212" r="8" fill="#6ee7b7"/>
    <!-- trofej -->
    <path d="M306,222 h20 v10 a10,10 0 0 1 -20,0 Z" fill="#ffd166"/>
    <rect x="312" y="240" width="8" height="8" fill="#e8b52a"/>
    <rect x="306" y="246" width="20" height="4" rx="2" fill="#e8b52a"/>
    <path d="M306,224 q-8,2 -4,10 M326,224 q8,2 4,10" fill="none" stroke="#e8b52a" stroke-width="3"/>
    <!-- knihy -->
    <rect x="348" y="222" width="9" height="26" rx="2" fill="#6c63ff"/>
    <rect x="359" y="226" width="9" height="22" rx="2" fill="#ff6b6b"/>
    <rect x="370" y="220" width="9" height="28" rx="2" fill="#43b581"/>
  </g>

  <!-- dveře -->
  <g>
    <rect x="348" y="306" width="70" height="214" rx="6" fill="#a5673f"/>
    <rect x="356" y="316" width="54" height="90" rx="4" fill="#96552f"/>
    <rect x="356" y="416" width="54" height="94" rx="4" fill="#96552f"/>
    <circle cx="360" cy="416" r="5" fill="#ffd166"/>
  </g>

  <!-- ===== PODLAHA ===== -->
  <rect x="0" y="580" width="430" height="352" fill="url(#g-podlaha)"/>
  <g stroke="#c99556" stroke-width="2.5" opacity="0.7">
    <line x1="0" y1="640" x2="430" y2="640"/>
    <line x1="0" y1="712" x2="430" y2="712"/>
    <line x1="0" y1="792" x2="430" y2="792"/>
    <line x1="0" y1="876" x2="430" y2="876"/>
  </g>
  <g stroke="#c99556" stroke-width="2" opacity="0.5">
    <line x1="90"  y1="580" x2="90"  y2="640"/>
    <line x1="300" y1="580" x2="300" y2="640"/>
    <line x1="180" y1="640" x2="180" y2="712"/>
    <line x1="370" y1="640" x2="370" y2="712"/>
    <line x1="60"  y1="712" x2="60"  y2="792"/>
    <line x1="250" y1="712" x2="250" y2="792"/>
    <line x1="150" y1="792" x2="150" y2="876"/>
    <line x1="340" y1="792" x2="340" y2="876"/>
    <line x1="240" y1="876" x2="240" y2="932"/>
  </g>
  <rect x="0" y="580" width="430" height="10" fill="#00000022"/>

  <!-- RANNÍ PAPRSEK Z OKNA (člen 1, fáze 2 — viditelný jen při .rano;
       pod nábytkem, aby světlo „za“ ním padalo) + prach ve světle -->
  <g id="rano-paprspek">
    <path d="M150,92 L150,270 L235,660 L400,660 Z" fill="url(#g-paprspek)"/>
  </g>
  <g id="prach" fill="#fff8e0">
    <circle cx="196" cy="310" r="2"/>
    <circle cx="238" cy="420" r="1.5"/>
    <circle cx="272" cy="500" r="2.4"/>
    <circle cx="310" cy="580" r="1.6"/>
    <circle cx="182" cy="392" r="1.4"/>
    <circle cx="252" cy="612" r="2"/>
  </g>

  <!-- koberček -->
  <ellipse cx="212" cy="806" rx="180" ry="82" fill="#ffc2cf"/>
  <ellipse cx="212" cy="806" rx="146" ry="62" fill="#ff8fa3"/>

  <!-- ===== POSTEL (vlevo) ===== -->
  <ellipse cx="64" cy="788" rx="66" ry="16" fill="#00000022"/>
  <g>
    <!-- čelo postele: dřevěné s deskami a špičkami -->
    <rect x="8" y="548" width="112" height="44" rx="10" fill="#8f5d38"/>
    <rect x="8" y="548" width="112" height="9" rx="4.5" fill="#b07a4f"/>
    <g stroke="#6e4325" stroke-width="2" opacity=".55"><line x1="46" y1="558" x2="46" y2="590"/><line x1="82" y1="558" x2="82" y2="590"/></g>
    <circle cx="14" cy="548" r="6" fill="#b07a4f" stroke="#6e4325" stroke-width="1.6"/>
    <circle cx="114" cy="548" r="6" fill="#b07a4f" stroke="#6e4325" stroke-width="1.6"/>
    <!-- matrace + prostěradlo -->
    <rect x="14" y="582" width="100" height="196" rx="14" fill="#e9e2f5" stroke="#cfc6e3" stroke-width="2"/>
    <!-- polštáře -->
    <rect x="20" y="590" width="42" height="34" rx="12" fill="#ffffff" stroke="#dcd3ec" stroke-width="2"/>
    <rect x="66" y="592" width="42" height="32" rx="12" fill="#ffd9e6" stroke="#f0b4c8" stroke-width="2"/>
    <path d="M28,602 q12,-5 26,0 M74,603 q12,-5 26,0" fill="none" stroke="#e5ddcc" stroke-width="2" stroke-linecap="round" opacity=".8"/>
    <!-- deka s vzorem -->
    <path d="M14,640 q50,-14 100,0 v122 a14,14 0 0 1 -14,14 h-72 a14,14 0 0 1 -14,-14 Z" fill="#6c63ff"/>
    <path d="M14,640 q50,-14 100,0 v16 q-50,-12 -100,0 Z" fill="#b9b3ff"/>
    <path d="M14,656 q50,-12 100,0" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="5 5" opacity=".7"/>
    <g fill="#8b84ff" opacity=".85"><circle cx="34" cy="684" r="3"/><circle cx="64" cy="676" r="3"/><circle cx="94" cy="684" r="3"/><circle cx="34" cy="736" r="3"/><circle cx="94" cy="736" r="3"/><circle cx="64" cy="750" r="3"/></g>
    <path d="M20,770 q44,6 88,0" fill="none" stroke="#4f47d6" stroke-width="3" opacity=".5"/>
    <!-- záhyby a stín dekého -->
    <path d="M30,668 q6,40 -2,84 M98,668 q-6,40 2,84" fill="none" stroke="#5148d9" stroke-width="2.4" opacity=".35" stroke-linecap="round"/>
    <!-- plyšová hvězda -->
    <path d="M64,698 l6,12 13,2 -9,9 2,13 -12,-6 -12,6 2,-13 -9,-9 13,-2 Z" fill="#ffd166" stroke="#e8b52a" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="60" cy="714" r="1.6" fill="#5a3b00"/><circle cx="69" cy="714" r="1.6" fill="#5a3b00"/><path d="M60,719 q4.5,3.5 9,0" fill="none" stroke="#5a3b00" stroke-width="1.5" stroke-linecap="round"/>
    <!-- nožičky -->
    <rect x="10" y="772" width="14" height="22" rx="4" fill="#8f5d38"/>
    <rect x="104" y="772" width="14" height="22" rx="4" fill="#8f5d38"/>
  </g>

  <!-- ===== PRACOVNÍ ZONA (kroužkovka + stůl + monitor + postava + kamera) =====
       Celá zóna je zabalená v jednom <g> s translate(-65,-240): rozhodovací
       panel (#panel, bottom 108 px) dřív zakrýval postavu i při volbě
       (hlava ve viewBox y≈480–540, panel začíná ≈350–420). Posunem výš a
       doleva (police začíná až na x=236) zůstává postava nad panelem a
       kompozice u stolu se nemění —
       CSS animace uvnitř zóny (#postava idle, #monitor-displej pulz,
       #kruzovkova-svetla svit, #kamera-rec blik) se transformace
       obalu skládají, protože animují vnořené skupiny. -->
  <g id="pracovni-zona" transform="translate(-65,-240)">
  <!-- ===== KROUŽKOVÁ SVĚTLA (vlevo od stolu) ===== -->
  <g id="kruzovkova-svetla">
    <!-- stolní kroužkové světlo na rohu stolu (ne na zemi, ať nestojí v posteli) -->
    <rect x="188" y="612" width="5" height="27" rx="2" fill="#3a3f5c"/>
    <rect x="180" y="634" width="22" height="6" rx="3" fill="#2d3250"/>
    <circle cx="190" cy="594" r="26" fill="#fffbe8" opacity="0.14"/>
    <circle cx="190" cy="594" r="17" fill="none" stroke="#ffffff" stroke-width="7"/>
    <circle cx="190" cy="594" r="17" fill="none" stroke="#fffbe8" stroke-width="3" opacity="0.9"/>
  </g>

  <!-- ===== STŮL UPROSTŘED ===== -->
  <ellipse cx="252" cy="792" rx="98" ry="18" fill="#00000022"/>
  <g>
    <rect x="176" y="654" width="14" height="132" rx="5" fill="#96653e"/>
    <rect x="316" y="654" width="14" height="132" rx="5" fill="#96653e"/>
    <rect x="168" y="638" width="170" height="18" rx="7" fill="#c98d5a"/>
    <rect x="168" y="638" width="170" height="7" rx="3.5" fill="#d9a06c"/>
  </g>

  <!-- monitor (klikací — člen 3) -->
  <g id="monitor">
    <rect x="245" y="612" width="16" height="28" fill="#2d3250"/>
    <ellipse cx="253" cy="640" rx="26" ry="6" fill="#2d3250"/>
    <rect x="204" y="522" width="98" height="92" rx="9" fill="#2d3250"/>
    <rect id="monitor-displej" x="211" y="529" width="84" height="72" rx="5" fill="url(#g-monitor)"/>
    <!-- UI na displeji: logo + sloupečky příspěvků -->
    <path d="M224,542 l4,8 9,1 -6,6 1,9 -8,-4 -8,4 1,-9 -6,-6 9,-1 Z" fill="#ffffff" opacity="0.95"/>
    <rect x="244" y="540" width="42" height="6" rx="3" fill="#ffffff" opacity="0.8"/>
    <rect x="244" y="550" width="30" height="6" rx="3" fill="#ffffff" opacity="0.55"/>
    <rect x="219" y="566" width="22" height="26" rx="4" fill="#ffffff" opacity="0.85"/>
    <rect x="245" y="566" width="22" height="26" rx="4" fill="#ffffff" opacity="0.65"/>
    <rect x="271" y="566" width="18" height="26" rx="4" fill="#ffffff" opacity="0.5"/>
    <!-- srdíčko vyletí z monitoru při react animaci (řídí CSS .monitor-react);
         pozice napravo od monitoru, ať nepřekrývá obličej postavy -->
    <g id="monitor-srdko">
      <path d="M330,604 c-3.2,-4.4 -9.6,-2.2 -9.6,3.2 c0,4.4 6.2,7.8 9.6,11 c3.4,-3.2 9.6,-6.6 9.6,-11 c0,-5.4 -6.4,-7.6 -9.6,-3.2 Z" fill="#ff4d6d"/>
    </g>
  </g>

  <!-- klávesnice + hrnek -->
  <rect x="214" y="630" width="78" height="9" rx="4" fill="#3a3f5c"/>
  <g>
    <rect x="304" y="618" width="18" height="21" rx="4" fill="#ff6b6b"/>
    <path d="M322,622 q8,4 0,12" fill="none" stroke="#ff6b6b" stroke-width="4"/>
    <ellipse cx="313" cy="618" rx="9" ry="3" fill="#ffffff"/>
  </g>

  <!-- ===== POSTAVA (Sparky u stolu) ===== -->
  <g id="postava">
    <!-- tělo / mikina -->
    <g id="postava-telo">
      <path d="M222,648 q-4,-52 12,-70 q10,-12 21,-12 q11,0 21,12 q16,18 12,70 Z" fill="#ff8c1a"/>
      <path d="M233,576 q22,16 44,0 l-4,-10 q-18,12 -36,0 Z" fill="#e67300"/>
      <!-- kapuce vzadu -->
      <path d="M232,572 q23,-16 46,0 q-6,-14 -23,-14 q-17,0 -23,14 Z" fill="#ffb347"/>
      <!-- paže k klávesnici -->
      <path d="M226,596 q-14,22 -6,40 q2,6 9,5" fill="none" stroke="#ff8c1a" stroke-width="15" stroke-linecap="round"/>
      <path d="M284,596 q14,22 6,40 q-2,6 -9,5" fill="none" stroke="#ff8c1a" stroke-width="15" stroke-linecap="round"/>
      <circle cx="231" cy="641" r="7.5" fill="#ffd9b3"/>
      <circle cx="279" cy="641" r="7.5" fill="#ffd9b3"/>
    </g>
    <!-- hlava -->
    <g id="postava-hlava">
      <circle cx="231" cy="512" r="7" fill="#ffd9b3"/>
      <circle cx="279" cy="512" r="7" fill="#ffd9b3"/>
      <circle cx="255" cy="510" r="30" fill="#ffd9b3"/>
      <!-- vlasy: vztyčené jiskry -->
      <path d="M226,502 l-6,-16 12,6 2,-16 10,10 6,-16 8,14 8,-12 4,14 12,-8 -2,14 12,-2 -8,12 q-14,-22 -44,-22 q-18,0 -24,22 Z" fill="#ff7a00"/>
      <path d="M244,470 l4,-12 6,10 Z" fill="#ffb347"/>
      <!-- obličej -->
      <g id="postava-oci">
        <g class="oci-tecka">
          <circle cx="245" cy="512" r="3.6" fill="#2d3250"/>
          <circle cx="265" cy="512" r="3.6" fill="#2d3250"/>
          <circle cx="246.4" cy="510.6" r="1.2" fill="#ffffff"/>
          <circle cx="266.4" cy="510.6" r="1.2" fill="#ffffff"/>
        </g>
        <g class="oci-pulmesic">
          <path d="M241,512 q4,4 8,0" fill="none" stroke="#2d3250" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M261,512 q4,4 8,0" fill="none" stroke="#2d3250" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <!-- nadšené: velké lesklé oči -->
        <g class="oci-nadsene">
          <circle cx="245" cy="512" r="5.6" fill="#2d3250"/>
          <circle cx="265" cy="512" r="5.6" fill="#2d3250"/>
          <circle cx="243" cy="509.6" r="2.4" fill="#ffffff"/>
          <circle cx="263" cy="509.6" r="2.4" fill="#ffffff"/>
          <circle cx="247.8" cy="514.2" r="1" fill="#ffffff" opacity=".9"/>
          <circle cx="267.8" cy="514.2" r="1" fill="#ffffff" opacity=".9"/>
        </g>
        <!-- překvapení: vykulené oči -->
        <g class="oci-prekwap">
          <circle cx="245" cy="512" r="6" fill="#ffffff" stroke="#2d3250" stroke-width="1.4"/>
          <circle cx="265" cy="512" r="6" fill="#ffffff" stroke="#2d3250" stroke-width="1.4"/>
          <circle cx="245" cy="512.5" r="2.3" fill="#2d3250"/>
          <circle cx="265" cy="512.5" r="2.3" fill="#2d3250"/>
        </g>
      </g>
      <!-- obočí (výchozí / nadzvednuté — přepíná CSS) -->
      <g id="postava-oboci">
        <g class="oboci-vychodni">
          <path d="M240,504 q5,-3 9,-1" fill="none" stroke="#e05c00" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M261,503 q4,-2 9,1" fill="none" stroke="#e05c00" stroke-width="2.2" stroke-linecap="round"/>
        </g>
        <g class="oboci-hore">
          <path d="M239,500 q5,-4 10,-2" fill="none" stroke="#e05c00" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M261,499 q4,-3 10,1" fill="none" stroke="#e05c00" stroke-width="2.2" stroke-linecap="round"/>
        </g>
      </g>
      <!-- tváře -->
      <circle cx="238" cy="521" r="4.6" fill="#ffb3c1" opacity="0.65"/>
      <circle cx="272" cy="521" r="4.6" fill="#ffb3c1" opacity="0.65"/>
      <!-- pusa: úsměv / chmouř (přepíná CSS třída .sad) -->
      <path id="postava-usmev" d="M249,522 q6,6 12,0" fill="none" stroke="#c96a4a" stroke-width="2.6" stroke-linecap="round"/>
      <path id="postava-chmouc" d="M249,526 q6,-5 12,0" fill="none" stroke="#c96a4a" stroke-width="2.6" stroke-linecap="round"/>
      <!-- velký úsměv (nadšené) / pusa „o" (překvapení) -->
      <path id="postava-smich" d="M247,520 q8,10 16,0" fill="none" stroke="#c96a4a" stroke-width="2.8" stroke-linecap="round"/>
      <ellipse id="postava-oceko" cx="255" cy="524" rx="3" ry="3.8" fill="none" stroke="#c96a4a" stroke-width="2.4"/>
      <!-- unavený: přivřené oči + vřečka (přepíná CSS třída .unaveny — člen 1, fáze 2) -->
      <g class="oci-unaveny">
        <path d="M240,513 q5,4 10,0" fill="none" stroke="#2d3250" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M260,513 q5,4 10,0" fill="none" stroke="#2d3250" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <g class="vrecka-unaveny" fill="none" stroke="#e8a0a0" stroke-width="1.8" stroke-linecap="round" opacity="0.85">
        <path d="M241,519 q4,2.5 8,0"/>
        <path d="M261,519 q4,2.5 8,0"/>
      </g>
      <!-- rozhodné obočí (přepíná CSS třída .decidovany — člen 1, fáze 2) -->
      <g class="oboci-rozhodne">
        <path d="M238,502 q6,0 11,4" fill="none" stroke="#e05c00" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M261,506 q5,-4 10,-4" fill="none" stroke="#e05c00" stroke-width="2.4" stroke-linecap="round"/>
      </g>
      <!-- pusa: rovná (unavený) / sebavedomá (rozhodný) -->
      <path class="pusa-rovna" d="M249,525 q6,1 12,0" fill="none" stroke="#c96a4a" stroke-width="2.6" stroke-linecap="round"/>
      <path class="pusa-sirdko" d="M248,523 q7,4 13,-2" fill="none" stroke="#c96a4a" stroke-width="2.6" stroke-linecap="round"/>
      <!-- hvězdička do vlasů (motiv Sparky — bliká: CSS #postava-hvezdicka) -->
      <path id="postava-hvezdicka" d="M228,492 l2.6,5.2 5.7,.8 -4.1,4 1,5.7 -5.2,-2.7 -5.1,2.7 1,-5.7 -4.2,-4 5.7,-.8 Z" fill="#ffd166" stroke="#e8b52a" stroke-width="1.2"/>
    </g>
    <!-- jiskry (react) -->
    <g id="postava-jiskry">
      <path d="M204,478 l4,9 9,1 -6,6 1,9 -8,-4 -8,4 1,-9 -6,-6 9,-1 Z" fill="#ffd166"/>
      <path d="M302,492 l3,7 7,1 -5,5 1,7 -6,-3 -6,3 1,-7 -5,-5 7,-1 Z" fill="#ff8fa3"/>
    </g>
  </g>

  <!-- ===== KAMERA NA TRIPODU (vpravo) ===== -->
  <g>
    <ellipse cx="384" cy="806" rx="42" ry="12" fill="#00000022"/>
    <g stroke="#3a3f5c" stroke-width="7" stroke-linecap="round">
      <line x1="384" y1="652" x2="356" y2="800"/>
      <line x1="384" y1="652" x2="412" y2="800"/>
      <line x1="384" y1="652" x2="386" y2="792"/>
    </g>
    <rect x="380" y="620" width="8" height="36" fill="#2d3250"/>
    <rect x="362" y="592" width="46" height="32" rx="7" fill="#3a3f5c"/>
    <circle cx="368" cy="608" r="10" fill="#22254a"/>
    <circle cx="368" cy="608" r="5.5" fill="#7ee8fa"/>
    <circle id="kamera-rec" cx="401" cy="599" r="3.4" fill="#ff4d6d"/>
    <rect x="386" y="598" width="16" height="12" rx="2" fill="#22254a"/>
    <rect x="388" y="600" width="12" height="8" rx="1" fill="#7ee8fa" opacity="0.8"/>
  </g>
  </g><!-- /pracovni-zona -->

  <!-- ===== KOČIČKA NA KOBERCI (klikací — člen 3) ===== -->
  <g id="kocka">
    <ellipse cx="300" cy="852" rx="42" ry="10" fill="#00000018"/>
    <path id="kocka-ocas" d="M330,838 q22,-4 18,-24 q-2,-10 -12,-10" fill="none" stroke="#f4a259" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="298" cy="838" rx="36" ry="17" fill="#f4a259"/>
    <path d="M282,826 q6,6 0,12 M296,824 q6,7 0,14 M310,826 q6,6 0,12" fill="none" stroke="#e08b3e" stroke-width="3" stroke-linecap="round"/>
    <circle cx="268" cy="832" r="14" fill="#f4a259"/>
    <path d="M258,822 l-2,-9 8,5 Z" fill="#f4a259"/>
    <path d="M276,820 l4,-8 4,8 Z" fill="#f4a259"/>
    <path d="M258,822 l-2,-9 8,5 Z M276,820 l4,-8 4,8 Z" fill="#e08b3e" opacity="0.5"/>
    <!-- zavřené oči (spí) — CSS je schová, když se kočka probudí -->
    <path class="kocka-oci-zavrene" d="M262,832 q3,3 6,0 M272,832 q3,3 6,0" fill="none" stroke="#7a4a1e" stroke-width="2" stroke-linecap="round"/>
    <!-- otevřené oči (probuzená) — CSS je zobrazí -->
    <g id="kocka-oci">
      <circle cx="264.5" cy="831" r="2.4" fill="#2d3250"/>
      <circle cx="275.5" cy="831" r="2.4" fill="#2d3250"/>
      <circle cx="265.3" cy="830.2" r="0.9" fill="#ffffff"/>
      <circle cx="276.3" cy="830.2" r="0.9" fill="#ffffff"/>
    </g>
    <ellipse cx="270" cy="838" rx="2.6" ry="2" fill="#e08b3e"/>
    <!-- „mňau“ bublina (CSS .prebuzena) -->
    <g id="kocka-mnau">
      <rect x="238" y="766" width="66" height="30" rx="15" fill="#ffffff"/>
      <path d="M262,795 l6,11 l9,-11 Z" fill="#ffffff"/>
      <text x="271" y="786" text-anchor="middle" font-size="15" font-weight="700" fill="#2d3250" font-family="Segoe UI, system-ui, sans-serif">mňau!</text>
    </g>
  </g>

  <!-- ===== ROSTLINKA (ve spodním rohu, klikací — člen 3) ===== -->
  <g id="rostlina">
    <ellipse cx="36" cy="906" rx="30" ry="8" fill="#00000022"/>
    <path class="list list-levy" d="M36,846 q-20,-18 -8,-40 q14,10 12,38 Z" fill="#43b581"/>
    <path class="list list-pravy" d="M38,846 q22,-16 12,-40 q-16,8 -16,38 Z" fill="#57cc99"/>
    <path d="M37,850 q0,-28 0,-34" stroke="#2d8a5e" stroke-width="3" fill="none"/>
    <path d="M18,868 h38 l-6,38 h-26 Z" fill="#e07a5f"/>
    <rect x="14" y="862" width="46" height="10" rx="4" fill="#d1664a"/>
  </g>

  <!-- ranní teplý tint (řídí CSS třída .rano — člen 1, fáze 2) -->
  <rect id="rano-tint" x="0" y="0" width="430" height="932" fill="url(#g-rano-tint)" opacity="0" pointer-events="none"/>

  <!-- večerní atmosférický overlay (řídí CSS třída .vecer) -->
  <rect id="noce-overlay" x="0" y="0" width="430" height="932" fill="#10143a" opacity="0" pointer-events="none"/>

  <!-- ===== HVĚZDY NA ZDI (řídí CSS třída .noc na #mistnost — člen 3) =====
       nad overlaym, aby v noci svítily; na zeď, kde nic jiného není -->
  <g id="noce-hvezdy">
    <circle cx="185" cy="110" r="2.2" fill="#ffffff"/>
    <circle cx="215" cy="165" r="1.6" fill="#ffe9a8"/>
    <circle cx="175" cy="235" r="2"   fill="#ffffff"/>
    <circle cx="250" cy="300" r="1.7" fill="#ffe9a8"/>
    <circle cx="200" cy="320" r="1.5" fill="#ffffff"/>
    <circle cx="135" cy="330" r="1.6" fill="#ffffff"/>
    <circle cx="300" cy="330" r="2"   fill="#ffe9a8"/>
    <circle cx="95"  cy="395" r="2"   fill="#ffffff"/>
    <circle cx="170" cy="400" r="2.2" fill="#ffe9a8"/>
    <circle cx="320" cy="425" r="1.6" fill="#ffffff"/>
    <circle cx="60"  cy="465" r="1.7" fill="#ffffff"/>
  </g>
</svg>`;

  const mistnost = document.getElementById("mistnost");
  if (mistnost) mistnost.innerHTML = SVG;

  /* ===== INTERAKTIVNÍ POKOJ (člen 3) =====
     Click listenery žijí tady — engine se jich nedotýká. Efekty
     řídí css/style.css (třídy .prebuzena/.mrceni/.zavlni/.blesk/
     .monitor-react). Animaci znovu spustíme odebráním třídy +
     reflow, ať rychlejší klepání nepřeskočí efekt. */
  function interaktivni(id, trida, dobaMs) {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("click", () => {
      el.classList.remove(trida);
      el.getBoundingClientRect(); // reflow — restart animace
      el.classList.add(trida);
      clearTimeout(el._fxT);
      el._fxT = setTimeout(() => el.classList.remove(trida), dobaMs);
    });
  }

  // kočka: probudí se (otevřené oči + „mňau“) a ocas zrychlí (.mrceni)
  const kocka = document.getElementById("kocka");
  const kockaOcas = document.getElementById("kocka-ocas");
  if (kocka && kockaOcas) {
    kocka.addEventListener("click", () => {
      kocka.classList.remove("prebuzena");
      kockaOcas.classList.remove("mrceni");
      kocka.getBoundingClientRect(); // reflow — restart animace
      kocka.classList.add("prebuzena");
      kockaOcas.classList.add("mrceni");
      clearTimeout(kocka._fxT);
      kocka._fxT = setTimeout(() => {
        kocka.classList.remove("prebuzena");
        kockaOcas.classList.remove("mrceni");
      }, 2100);
    });
  }

  interaktivni("rostlina", "zavlni", 1900);
  interaktivni("plakaty", "blesk", 620);
  interaktivni("monitor", "monitor-react", 1100);

  /* ===== KONFETY (juice — kontrakt s enginem, osoba 2) =====
     Engine při milníku / +10 sledujících jen přidá a po ~1,6 s
     odebere třídu „konfety" na #stage. Tady MutationObserver
     vyrobí kusy do vrstvy #fx-konfety; úklid zajišťuje timeout.
     Bez enginu, který třídu používá, je vrstva neviditelná. */
  const stage = document.getElementById("stage");
  if (stage) {
    const fx = document.createElement("div");
    fx.id = "fx-konfety";
    fx.setAttribute("aria-hidden", "true");
    stage.appendChild(fx);

    const BARVY = ["#ff7a00", "#ffd166", "#ff4d6d", "#2fa36b", "#4facfe", "#a78bfa"];
    let fxT = null;

    function spawnKonfety() {
      fx.classList.add("aktivni");
      fx.innerHTML = "";
      const frag = document.createDocumentFragment();
      for (let i = 0; i < 42; i++) {
        const k = document.createElement("span");
        k.className = "konfety-kousek";
        const sirka = 6 + Math.round(Math.random() * 5);
        k.style.width = sirka + "px";
        k.style.height = (sirka + 3 + Math.round(Math.random() * 5)) + "px";
        k.style.left = (Math.random() * 100).toFixed(1) + "%";
        k.style.background = BARVY[i % BARVY.length];
        if (Math.random() < 0.4) k.style.borderRadius = "50%";
        k.style.setProperty("--posun", Math.round(Math.random() * 80 - 40) + "px");
        k.style.setProperty("--rot", Math.round(Math.random() * 720 - 360) + "deg");
        k.style.animationDuration = (1.15 + Math.random() * 0.9).toFixed(2) + "s";
        k.style.animationDelay = (Math.random() * 0.3).toFixed(2) + "s";
        frag.appendChild(k);
      }
      fx.appendChild(frag);
      clearTimeout(fxT);
      fxT = setTimeout(() => {
        fx.classList.remove("aktivni");
        fx.innerHTML = "";
      }, 2700);
    }

    new MutationObserver(() => {
      if (stage.classList.contains("konfety") && !fx.classList.contains("aktivni")) {
        spawnKonfety();
      }
    }).observe(stage, { attributes: true, attributeFilter: ["class"] });
  }
})();