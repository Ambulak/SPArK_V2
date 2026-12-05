/* ============================================================
   SPArK — telefon: generátor profilovek (SVG, bez obrázků)
   Stejný styl jako Sparky v pokoji (room-postava.js): velké oči,
   obrys, tváře, hvězda na hrudi. Na profilovku stačí hlava + ramena.

   window.avatarSvg({ typ, vzhled, velikost, jmeno }) -> řetězec <svg>
   window.avatarPodleJmena(jmeno, velikost, vzhled)   -> řetězec <svg>
   typ: sparky | mama | tata | ben | mika | terka | dan | nela |
        studio | levandule | troll | fanclub | system | (jinak podle jména)
   vzhled (jen sparky): "kluk" (modrá mikina) | "holka" (růžová)
   ============================================================ */
(function () {
  "use strict";

  const OB = "#a84a00";

  /* hlava je kreslená v souřadnicích pokoje (střed obličeje 255,513)
     a zmenšená do čtverce 100×100 */
  const HLAVA = "translate(50 52) scale(.68) translate(-255 -513)";

  const OSOBY = {
    sparky: { bg: "#fde7c8", kuze: "#ffd9b3", stin: "#f2bd92", mikina: "#3b82f6", mikinaTm: "#2563eb", hvezda: true },
    mama:   { bg: "#d5f2ee", kuze: "#ffdcc0", stin: "#f2bd92", mikina: "#0d9488", mikinaTm: "#0f766e", vlasy: "#7a4a2b", vlasyTm: "#5a3419", styl: "mama" },
    tata:   { bg: "#dde4f2", kuze: "#f6cfa6", stin: "#e3b283", mikina: "#64748b", mikinaTm: "#475569", vlasy: "#3b2a20", vlasyTm: "#241810", styl: "tata" },
    ben:    { bg: "#d9f5df", kuze: "#f2c79c", stin: "#dfab7c", mikina: "#22c55e", mikinaTm: "#16a34a", vlasy: "#4a3020", vlasyTm: "#34200f", styl: "ben" },
    mika:   { bg: "#e4dcfb", kuze: "#f0cfae", stin: "#dcb28a", mikina: "#7c3aed", mikinaTm: "#6d28d9", vlasy: "#2b2140", vlasyTm: "#1c1530", styl: "mika" },
    terka:  { bg: "#fdf3c4", kuze: "#ffdcc0", stin: "#f2bd92", mikina: "#f5c518", mikinaTm: "#d9a800", vlasy: "#2b2b3a", vlasyTm: "#1b1b28", styl: "terka" },
    dan:    { bg: "#fbd9d9", kuze: "#d9a46f", stin: "#c48a58", mikina: "#ef4444", mikinaTm: "#dc2626", vlasy: "#4a2e17", vlasyTm: "#341e0d", styl: "dan" },
    nela:   { bg: "#e3f5c7", kuze: "#ffd2b0", stin: "#efb88c", mikina: "#84cc16", mikinaTm: "#65a30d", vlasy: "#c2410c", vlasyTm: "#9a3412", styl: "nela" }
  };

  /* jména ze hry -> typ */
  const JMENA = {
    "sparky": "sparky", "ty": "sparky",
    "máma": "mama", "mama": "mama", "mamka": "mama",
    "táta": "tata", "tata": "tata",
    "ben": "ben",
    "mika.v": "mika", "mika": "mika",
    "terka.k": "terka", "terka": "terka",
    "dan.z": "dan", "dan": "dan",
    "nela.n": "nela", "nela": "nela",
    "studio.sedm": "studio",
    "levandule o.s.": "levandule", "levandule": "levandule",
    "troll_kringe": "troll",
    "fanclub_official": "fanclub", "fanwin": "fanclub",
    "upozornění": "system"
  };

  const STAR = '<path d="M255,592 l2.6,5.4 5.9,.8 -4.3,4.1 1,5.9 -5.2,-2.8 -5.2,2.8 1,-5.9 -4.3,-4.1 5.9,-.8 Z" ' +
    'fill="#ffd166" stroke="#d99a00" stroke-width="1.4" transform="translate(50 91) scale(.95) translate(-255 -598)"/>';

  function telo(o, tvar) {
    let s = "";
    // trup / ramena
    s += '<path d="M8,102 Q10,80 33,75 Q50,84 67,75 Q90,80 92,102 Z" fill="' + o.mikina + '" stroke="' + OB + '" stroke-width="2" stroke-linejoin="round"/>';
    s += '<path d="M60,78 Q86,84 88,102 L76,102 Q76,88 60,78 Z" fill="' + o.mikinaTm + '" opacity=".5"/>';
    if (tvar === "tata") {
      // límec košile
      s += '<path d="M37,74 L50,90 L63,74 L58,72 L50,80 L42,72 Z" fill="#f1f5f9" stroke="' + OB + '" stroke-width="1.6" stroke-linejoin="round"/>';
    } else if (tvar === "mama") {
      s += '<path d="M35,75 Q50,92 65,75" fill="none" stroke="#ccfbf1" stroke-width="3" stroke-linecap="round"/>';
      s += '<circle cx="50" cy="93" r="2.2" fill="#fde68a"/>';
    } else {
      // límec kapuce + šňůrky
      s += '<path d="M35,75 Q50,89 65,75 L62,70 Q50,80 38,70 Z" fill="' + o.mikinaTm + '" stroke="' + OB + '" stroke-width="1.6" stroke-linejoin="round"/>';
      s += '<path d="M45,82 q-1,6 0,9 M55,82 q1,6 0,9" fill="none" stroke="#fff4dc" stroke-width="1.5" stroke-linecap="round"/>';
    }
    return s;
  }

  function krk(o) {
    return '<path d="M44,62 h12 v15 q-6,5 -12,0 Z" fill="' + o.stin + '" stroke="' + OB + '" stroke-width="1.6" stroke-linejoin="round"/>';
  }

  function hlava(o, st, vz) {
    const K = o.kuze, S = o.stin;
    const vl = o.vlasy || "#ff7a00", vt = o.vlasyTm || OB;
    let zad = "", predni = "", extra = "", ucho = true;

    if (st === "sparky") {
      const oranz = "#ff7a00";
      zad = vz === "holka"
        ? '<path d="M215,512 C209,466 234,448 255,448 C276,448 301,466 295,512 L300,566 Q291,574 280,560 L230,560 Q219,574 210,566 Z" fill="#e86c00" stroke="' + OB + '" stroke-width="2.4"/>'
        : '<path d="M218,508 C214,472 234,452 255,452 C276,452 296,472 292,508 Z" fill="#e86c00" stroke="' + OB + '" stroke-width="2.4"/>';
      predni =
        '<path d="M221,508 C219,486 233,472 255,472 C277,472 291,486 289,508 C284,498 277,492 268,490 C260,498 247,497 240,490 C232,494 225,500 221,508 Z" fill="' + oranz + '" stroke="' + OB + '" stroke-width="2.4"/>' +
        '<path d="M232,476 l-10,-20 17,11 Z" fill="' + oranz + '" stroke="' + OB + '" stroke-width="2.2"/>' +
        '<path d="M250,471 l2,-27 12,22 Z" fill="' + oranz + '" stroke="' + OB + '" stroke-width="2.2"/>' +
        '<path d="M270,472 l15,-19 1,22 Z" fill="' + oranz + '" stroke="' + OB + '" stroke-width="2.2"/>' +
        '<path d="M238,481 q10,-9 22,-9" fill="none" stroke="#ffb347" stroke-width="3.2"/>';
      if (vz === "holka") {
        // sponka-hvězdička v duhu sladěná s hrudí
        extra += '<path d="M229,484 l2.8,5.6 6.1,.9 -4.4,4.3 1,6.1 -5.5,-2.9 -5.5,2.9 1,-6.1 -4.4,-4.3 6.1,-.9 Z" fill="#ffd166" stroke="#d99a00" stroke-width="1.4"/>';
      }
    } else if (st === "mama") {
      zad = '<path d="M213,518 C206,464 236,446 255,446 C274,446 304,464 297,518 L301,562 Q255,578 209,562 Z" fill="' + vl + '" stroke="' + vt + '" stroke-width="2.4"/>';
      predni =
        '<path d="M221,510 C219,484 235,468 258,468 C281,468 291,486 289,510 C283,498 270,488 250,486 C236,490 227,498 221,510 Z" fill="' + vl + '" stroke="' + vt + '" stroke-width="2.4"/>' +
        '<path d="M236,480 q14,-10 30,-4" fill="none" stroke="#a8693f" stroke-width="3.2" stroke-linecap="round"/>';
      extra += '<circle cx="223" cy="531" r="3.4" fill="#fef3c7" stroke="#b08a2e" stroke-width="1.2"/><circle cx="287" cy="531" r="3.4" fill="#fef3c7" stroke="#b08a2e" stroke-width="1.2"/>';
    } else if (st === "tata") {
      predni =
        '<path d="M220,508 C215,478 232,464 255,464 C278,464 295,478 290,508 C285,497 277,490 267,488 C259,494 246,494 238,488 C230,492 225,498 220,508 Z" fill="' + vl + '" stroke="' + vt + '" stroke-width="2.4"/>';
      extra +=
        '<path d="M239,528 q16,-9 32,0 q-8,9 -16,3 q-8,6 -16,-3 Z" fill="' + vt + '"/>' +
        '<rect x="229" y="499" width="24" height="20" rx="6" fill="none" stroke="#1f2937" stroke-width="2.6"/>' +
        '<rect x="257" y="499" width="24" height="20" rx="6" fill="none" stroke="#1f2937" stroke-width="2.6"/>' +
        '<path d="M253,507 h4" stroke="#1f2937" stroke-width="2.6"/>';
    } else if (st === "ben") {
      predni =
        '<path d="M221,506 C219,490 224,498 222,512 C226,506 228,502 232,500 Z" fill="' + vl + '"/>' +
        '<path d="M219,502 C217,470 236,456 255,456 C274,456 293,470 291,502 C280,494 232,494 219,502 Z" fill="#f97316" stroke="' + OB + '" stroke-width="2.4"/>' +
        '<path d="M221,500 Q255,486 289,500 Q300,506 290,512 Q255,498 220,510 Z" fill="#ea580c" stroke="' + OB + '" stroke-width="2.4"/>' +
        '<path d="M255,458 v8" stroke="#ea580c" stroke-width="3"/>' +
        '<path d="M222,506 q-4,10 1,18 M288,506 q4,10 -1,18" fill="none" stroke="' + vl + '" stroke-width="6" stroke-linecap="round"/>';
    } else if (st === "mika") {
      // kapuce nahoře: obličej jen z části
      zad = '<path d="M207,524 C198,458 232,438 255,438 C278,438 312,458 303,524 Q301,548 288,556 L222,556 Q209,548 207,524 Z" fill="' + o.mikina + '" stroke="' + OB + '" stroke-width="2.4"/>';
      predni =
        '<path d="M214,516 C212,478 232,460 255,460 C278,460 298,478 296,516 C291,492 276,483 255,483 C234,483 219,492 214,516 Z" fill="' + o.mikina + '" stroke="' + OB + '" stroke-width="2.4"/>' +
        '<path d="M224,487 q8,-6 14,-5 M286,487 q-8,-6 -14,-5" fill="none" stroke="' + o.mikinaTm + '" stroke-width="3" stroke-linecap="round"/>';
      ucho = false;
    } else if (st === "terka") {
      zad = '<circle cx="224" cy="458" r="15" fill="' + vl + '" stroke="' + vt + '" stroke-width="2.2"/><circle cx="286" cy="458" r="15" fill="' + vl + '" stroke="' + vt + '" stroke-width="2.2"/>' +
        '<path d="M216,512 C210,468 234,450 255,450 C276,450 300,468 294,512 Z" fill="' + vl + '" stroke="' + vt + '" stroke-width="2.4"/>';
      predni =
        '<path d="M221,510 C219,486 233,470 255,470 C277,470 291,486 289,510 L289,496 Q255,484 221,496 Z" fill="' + vl + '" stroke="' + vt + '" stroke-width="2.4"/>';
      extra += '<circle cx="224" cy="458" r="5" fill="#f472b6"/><circle cx="286" cy="458" r="5" fill="#f472b6"/>';
    } else if (st === "dan") {
      const kc = (x, y, r) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + vl + '" stroke="' + vt + '" stroke-width="2"/>';
      zad = kc(228, 482, 15) + kc(246, 468, 15) + kc(266, 468, 15) + kc(283, 482, 15) + kc(222, 500, 11) + kc(288, 500, 11);
      predni = '<path d="M224,500 C226,486 240,480 255,480 C270,480 284,486 286,500 C276,492 266,490 255,494 C244,490 234,492 224,500 Z" fill="' + vl + '"/>';
    } else if (st === "nela") {
      zad = '<path d="M214,518 C208,466 236,449 255,449 C274,449 302,466 296,518 L298,548 Q255,562 212,548 Z" fill="' + vl + '" stroke="' + vt + '" stroke-width="2.4"/>';
      predni =
        '<path d="M221,510 C219,486 233,471 255,471 C277,471 291,486 289,510 C282,500 270,491 255,491 C240,491 228,500 221,510 Z" fill="' + vl + '" stroke="' + vt + '" stroke-width="2.4"/>';
      extra +=
        '<path d="M219,508 C214,452 296,452 291,508" fill="none" stroke="#1f2937" stroke-width="6" stroke-linecap="round"/>' +
        '<rect x="209" y="498" width="15" height="30" rx="7" fill="#374151" stroke="#111827" stroke-width="2"/>' +
        '<rect x="286" y="498" width="15" height="30" rx="7" fill="#374151" stroke="#111827" stroke-width="2"/>';
    }

    // oči a ústa
    const maluj = '<ellipse cx="242" cy="512" rx="7" ry="8" fill="#fff" stroke="#2d3250" stroke-width="1.6"/>' +
      '<ellipse cx="268" cy="512" rx="7" ry="8" fill="#fff" stroke="#2d3250" stroke-width="1.6"/>' +
      '<circle cx="243" cy="513" r="4.6" fill="#2d3250"/><circle cx="267" cy="513" r="4.6" fill="#2d3250"/>' +
      '<circle cx="244.8" cy="510.8" r="1.7" fill="#fff"/><circle cx="268.8" cy="510.8" r="1.7" fill="#fff"/>';
    const brv = st === "sparky" ? "#b34700" : (vt || "#7a3b00");
    const oboci = st === "mika"
      ? ""
      : '<path d="M234,499 q8,-5 15,-1 M261,498 q7,-4 15,1" fill="none" stroke="' + brv + '" stroke-width="3" stroke-linecap="round"/>';
    const pusa = st === "tata"
      ? '<path d="M247,539 q8,4 16,0" fill="none" stroke="#b5503a" stroke-width="2.6" stroke-linecap="round"/>'
      : st === "mika"
        ? '<path d="M249,531 q6,4 12,0" fill="none" stroke="#b5503a" stroke-width="2.6" stroke-linecap="round"/>'
        : '<path d="M246,530 q9,8 18,0" fill="none" stroke="#b5503a" stroke-width="2.8" stroke-linecap="round"/>';
    const ricka = st === "mama" || st === "terka" || st === "nela" || (st === "sparky" && vz === "holka")
      ? '<path d="M234,505 l-5,-3 M236,502 l-4,-5" stroke="#2d3250" stroke-width="1.8" stroke-linecap="round"/><path d="M276,505 l5,-3 M274,502 l4,-5" stroke="#2d3250" stroke-width="1.8" stroke-linecap="round"/>'
      : "";

    let s = '<g transform="' + HLAVA + '" stroke-linejoin="round" stroke-linecap="round">';
    s += zad;
    if (ucho) {
      s += '<circle cx="221" cy="514" r="8.5" fill="' + K + '" stroke="' + OB + '" stroke-width="2"/>' +
        '<circle cx="289" cy="514" r="8.5" fill="' + K + '" stroke="' + OB + '" stroke-width="2"/>';
    }
    s += '<ellipse cx="255" cy="513" rx="34" ry="32" fill="' + K + '" stroke="' + OB + '" stroke-width="2.4"/>';
    s += '<path d="M226,526 q29,30 58,0 q-4,22 -29,22 q-25,0 -29,-22 Z" fill="' + S + '" opacity=".55" stroke="none"/>';
    s += predni + maluj + ricka + oboci;
    s += '<circle cx="233" cy="526" r="5.6" fill="#ff9fb4" opacity=".7"/><circle cx="277" cy="526" r="5.6" fill="#ff9fb4" opacity=".7"/>';
    s += '<path d="M252,520 q3,4 6,0" fill="none" stroke="#d99a73" stroke-width="2"/>';
    s += pusa + extra + "</g>";
    return s;
  }

  /* organizace a trollové: ne člověk, jiná ikona */
  function ikona(typ) {
    switch (typ) {
      case "studio":
        return '<rect width="100" height="100" fill="#4c1d95"/>' +
          '<rect x="22" y="40" width="56" height="38" rx="6" fill="#f5f3ff"/>' +
          '<path d="M22,40 l8,-14 h12 l-8,14 Z M44,40 l8,-14 h12 l-8,14 Z M66,40 l8,-14 h8 l-4,14 Z" fill="#facc15" stroke="#1e1b4b" stroke-width="2" stroke-linejoin="round"/>' +
          '<rect x="22" y="40" width="56" height="10" fill="#1e1b4b"/>' +
          '<path d="M44,56 l16,9 -16,9 Z" fill="#7c3aed"/>';
      case "levandule":
        return '<rect width="100" height="100" fill="#166534"/>' +
          '<path d="M50,86 V40" stroke="#bbf7d0" stroke-width="3" stroke-linecap="round"/>' +
          '<path d="M50,74 q-14,-4 -18,-14 M50,68 q14,-4 18,-14" fill="none" stroke="#bbf7d0" stroke-width="3" stroke-linecap="round"/>' +
          '<ellipse cx="50" cy="26" rx="5" ry="8" fill="#a78bfa"/><ellipse cx="42" cy="34" rx="5" ry="8" fill="#8b5cf6" transform="rotate(-20 42 34)"/>' +
          '<ellipse cx="58" cy="34" rx="5" ry="8" fill="#8b5cf6" transform="rotate(20 58 34)"/>' +
          '<ellipse cx="45" cy="45" rx="5" ry="8" fill="#a78bfa" transform="rotate(-20 45 45)"/><ellipse cx="55" cy="45" rx="5" ry="8" fill="#a78bfa" transform="rotate(20 55 45)"/>';
      case "troll":
        return '<rect width="100" height="100" fill="#374151"/>' +
          '<circle cx="50" cy="52" r="30" fill="#d1d5db" stroke="#111827" stroke-width="2.5"/>' +
          '<path d="M33,42 l14,5 M67,42 l-14,5" stroke="#111827" stroke-width="3.5" stroke-linecap="round"/>' +
          '<circle cx="40" cy="50" r="3.4" fill="#111827"/><circle cx="60" cy="50" r="3.4" fill="#111827"/>' +
          '<path d="M30,62 Q50,86 70,62 Q50,70 30,62 Z" fill="#fff" stroke="#111827" stroke-width="2.5" stroke-linejoin="round"/>';
      case "fanclub":
        return '<rect width="100" height="100" fill="#f59e0b"/>' +
          '<path d="M50,16 l9,20 22,3 -16,15 4,22 -19,-11 -19,11 4,-22 -16,-15 22,-3 Z" fill="#fff7d6" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/>' +
          '<circle cx="74" cy="76" r="14" fill="#dc2626" stroke="#fff" stroke-width="3"/>' +
          '<path d="M74,68 v9" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="74" cy="83" r="2.4" fill="#fff"/>';
      default: // system
        return '<rect width="100" height="100" fill="#475569"/>' +
          '<path d="M50,22 L80,74 H20 Z" fill="#fbbf24" stroke="#78350f" stroke-width="3" stroke-linejoin="round"/>' +
          '<path d="M50,40 v18" stroke="#78350f" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="66" r="3.2" fill="#78350f"/>';
    }
  }

  function hash(t) {
    let h = 0;
    for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0;
    return h;
  }
  const PALETA = [
    ["#e0f2fe", "#0ea5e9", "#0369a1"], ["#fce7f3", "#db2777", "#9d174d"], ["#dcfce7", "#16a34a", "#166534"],
    ["#fef3c7", "#d97706", "#92400e"], ["#ede9fe", "#7c3aed", "#5b21b6"], ["#ffe4e6", "#e11d48", "#9f1239"]
  ];
  const VLASY = ["#3b2a20", "#7a4a2b", "#c2410c", "#1f1f2e", "#a16207"];

  function osobaZJmena(jmeno) {
    const h = hash(jmeno || "?");
    const p = PALETA[h % PALETA.length];
    return {
      bg: p[0], kuze: ["#ffd9b3", "#f2c79c", "#e0ac7b"][h % 3], stin: "#e8b88d",
      mikina: p[1], mikinaTm: p[2], vlasy: VLASY[(h >> 3) % VLASY.length], vlasyTm: "#2b1d12",
      styl: ["terka", "dan", "nela"][(h >> 5) % 3]
    };
  }

  function avatarSvg(opt) {
    opt = opt || {};
    let typ = opt.typ || "";
    const vel = opt.velikost || 40;
    const vz = opt.vzhled === "holka" ? "holka" : "kluk";
    if (!typ && opt.jmeno) typ = typZJmena(opt.jmeno);
    let vnitrek;
    const hlavickou = "<svg class=\"av av-" + (typ || "x") + "\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\" width=\"" + vel + "\" height=\"" + vel + "\" role=\"img\" aria-label=\"" +
      (opt.jmeno || typ || "profilovka").replace(/"/g, "") + "\" style=\"border-radius:50%;display:block;flex:none\">";
    if (["studio", "levandule", "troll", "fanclub", "system"].indexOf(typ) >= 0) {
      vnitrek = ikona(typ);
    } else {
      let o = OSOBY[typ];
      let st = o ? o.styl : null;
      if (typ === "sparky") {
        o = Object.assign({}, OSOBY.sparky, vz === "holka" ? { mikina: "#ec4899", mikinaTm: "#be185d", bg: "#fbe0ee" } : {});
        st = "sparky";
      } else if (!o) {
        o = osobaZJmena(opt.jmeno);
        st = o.styl;
      }
      vnitrek = '<rect width="100" height="100" fill="' + o.bg + '"/>' +
        telo(o, st) + krk(o) + hlava(o, st, vz) +
        (o.hvezda ? STAR : "");
    }
    return hlavickou + vnitrek + "</svg>";
  }

  function typZJmena(jmeno) {
    const k = String(jmeno || "").replace(/^@/, "").trim().toLowerCase();
    if (JMENA[k]) return JMENA[k];
    return ""; // neznámý člověk: vygeneruje se ze jména
  }

  function avatarPodleJmena(jmeno, velikost, vzhled) {
    return avatarSvg({ typ: typZJmena(jmeno), jmeno: jmeno, velikost: velikost, vzhled: vzhled });
  }

  window.avatarSvg = avatarSvg;
  window.avatarPodleJmena = avatarPodleJmena;
  window.avatarTypZJmena = typZJmena;
})();

