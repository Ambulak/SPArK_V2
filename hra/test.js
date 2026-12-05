"use strict";

/* SPArK – headless test harness (test.html + Edge headless --dump-dom) */

const reportLines = [];
function rep(ok, msg) { reportLines.push((ok ? "PASS " : "FAIL ") + msg); }

const VARIANY = ["v1", "v2", "v3", "v4"];
const DENY_DATA = [null,
  typeof DEN1 !== "undefined" ? DEN1 : null,
  typeof DEN2 !== "undefined" ? DEN2 : null,
  typeof DEN3 !== "undefined" ? DEN3 : null,
  typeof DEN4 !== "undefined" ? DEN4 : null,
  typeof DEN5 !== "undefined" ? DEN5 : null,
  typeof DEN6 !== "undefined" ? DEN6 : null,
  typeof DEN7 !== "undefined" ? DEN7 : null
];

/* Povolené flagy (den, ve kterém se nastavují, je v promptu agenta) */
const ZNAME_FLAGY = ["bezPostu", "twDeclined", "collabAccepted", "partnerAccepted", "mikaStory"];

const KOMB = (function () {
  const out = [];
  for (let m = 0; m < 32; m++) {
    const f = {};
    if (m & 1) f.bezPostu = true;
    if (m & 2) f.twDeclined = true;
    if (m & 4) f.collabAccepted = true;
    if (m & 8) f.partnerAccepted = true;
    if (m & 16) f.mikaStory = true;
    out.push(f);
  }
  return out;
})();

function viditelneDecisions(scenar, flags) {
  return scenar.decisions.filter(function (d) {
    if (d.if && !flags[d.if]) return false;
    if (d.unless && flags[d.unless]) return false;
    return true;
  });
}

function traceDelta(o, stav) {
  if (typeof o.trace === "number") return o.trace;
  if (o.traceFrom === "obsahStupnice") return stav ? stav.obsahStupnice : 0;
  return 0;
}

/* ===== schema validace variantu ===== */

function ovgeriVariantu(o, popisi) {
  const failsBefore = reportLines.length;

  if (typeof o !== "object" || o === null) { rep(false, popisi + ": chybí object"); return; }
  if (typeof o.title !== "string" || !o.title) { rep(false, popisi + ": chybí title"); }
  if (typeof o.intro !== "string" || !o.intro) { rep(false, popisi + ": chybí intro"); }
  if (typeof o.end !== "string" || !o.end) { rep(false, popisi + ": chybí end"); }
  if (!Array.isArray(o.decisions)) { rep(false, popisi + ": chybí decisions"); return; }
  if (o.decisions.length < 5) { rep(false, popisi + ": decisions má " + o.decisions.length + " (<5)"); }

  /* flagy */
  const flagsUsed = {};
  o.decisions.forEach(function (d) {
    if (d.if) flagsUsed[d.if] = true;
    if (d.unless) flagsUsed[d.unless] = true;
    (d.options || []).forEach(function (op) { if (op.set) flagsUsed[op.set] = true; });
  });
  Object.keys(flagsUsed).forEach(function (f) {
    if (ZNAME_FLAGY.indexOf(f) === -1) rep(false, popisi + ": neznámý flag \"" + f + "\"");
  });

  /* rozhodnutí */
  o.decisions.forEach(function (d, di) {
    const dpop = popisi + " R" + (di + 1);
    if (typeof d.scene !== "string" || !d.scene) rep(false, dpop + ": chybí scene");
    if (d.time !== undefined && typeof d.time !== "string") rep(false, dpop + ": time není string");
    if (d.prompt !== undefined && d.prompt !== null && typeof d.prompt !== "string") rep(false, dpop + ": prompt není string");
    if (d.if !== undefined && typeof d.if !== "string") rep(false, dpop + ": if není string");
    if (d.unless !== undefined && typeof d.unless !== "string") rep(false, dpop + ": unless není string");
    if (!Array.isArray(d.options) || d.options.length < 3 || d.options.length > 4) {
      rep(false, dpop + ": options má " + (d.options ? d.options.length : 0) + " (požadováno 3–4)");
      return;
    }
    d.options.forEach(function (op, oi) {
      const opop = dpop + " O" + (oi + 1);
      if (typeof op.text !== "string" || !op.text.trim()) rep(false, opop + ": chybí text");
      if (typeof op.out !== "string" || !op.out) rep(false, opop + ": chybí out");
      if (typeof op.fans !== "number" || !isFinite(op.fans)) rep(false, opop + ": fans není číslo");
      if (typeof op.trace !== "number" && op.traceFrom !== "obsahStupnice") rep(false, opop + ": chybí trace/traceFrom");
      if (op.trace !== undefined && (typeof op.trace !== "number" || !isFinite(op.trace))) rep(false, opop + ": trace není číslo");
      if (op.scale !== undefined && typeof op.scale !== "number") rep(false, opop + ": scale není číslo");
      if (op.set !== undefined && typeof op.set !== "string") rep(false, opop + ": set není string");
    });
  });

  /* právě 5 viditelných rozhodnutí v každé kombinaci flagů */
  KOMB.forEach(function (flags) {
    const n = viditelneDecisions(o, flags).length;
    if (n !== 5) rep(false, popisi + ": " + n + " viditelných rozhodnutí pri " + JSON.stringify(flags));
  });

  if (reportLines.length === failsBefore) rep(true, popisi + ": OK (schéma, 5 rozhodnutí, 32 flag-kombinací)");
}

/* ===== ZAVER ===== */

function overZaver() {
  if (typeof ZAVER === "undefined" || !ZAVER) { rep(false, "ZAVER chybí"); return; }
  const failsBefore = reportLines.length;
  ["scena", "timelineText", "zprava1", "zprava2", "otazka", "odpoved", "odhaleniText", "konecText"]
    .forEach(function (k) {
      if (typeof ZAVER[k] !== "string" || !ZAVER[k]) rep(false, "ZAVER." + k + " chybí");
    });
  if (!ZAVER.epilogy) { rep(false, "ZAVER.epilogy chybí"); }
  else {
    ["ZLATÝ ÚSVIT", "ZRCADLO", "TICHÝ PROUD", "STÁLE TAM"].forEach(function (k) {
      if (typeof ZAVER.epilogy[k] !== "string" || !ZAVER.epilogy[k]) rep(false, "ZAVER.epilogy." + k + " chybí");
    });
  }
  if (reportLines.length === failsBefore) rep(true, "ZAVER: OK");
}

/* ===== logika engine ===== */

function overRouting() {
  rep(routuj(40, 10) === "v1", "routuj(40,10)=v1");
  rep(routuj(40, 9) === "v2", "routuj(40,9)=v2");
  rep(routuj(39, 10) === "v3", "routuj(39,10)=v3");
  rep(routuj(39, 9) === "v4", "routuj(39,9)=v4");
  rep(routuj(0, 0) === "v4", "routuj(0,0)=v4");
  rep(routuj(1000, 100) === "v1", "routuj(1000,100)=v1");
}

function overEpilog() {
  const save = stav;
  stav = { fanousci: 100, stopa: 100 }; rep(vyberEpilog() === "ZRCADLO", "epilog fan≥40 stopa≥50 = ZRCADLO");
  stav = { fanousci: 100, stopa: 10 }; rep(vyberEpilog() === "ZLATÝ ÚSVIT", "epilog fan≥40 stopa<50 = ZLATÝ ÚSVIT");
  stav = { fanousci: 10, stopa: 10 }; rep(vyberEpilog() === "TICHÝ PROUD", "epilog fan<40 stopa<50 = TICHÝ PROUD");
  stav = { fanousci: 10, stopa: 100 }; rep(vyberEpilog() === "STÁLE TAM", "epilog fan<40 stopa≥50 = STÁLE TAM");
  stav = save;
}

/* ===== simulace prožití ===== */

function simulate(jmeno, vyber) {
  try {
    spustHru();
    const navstivene = {};
    for (let den = 1; den <= 7; den++) {
      const scenar = aktualniScenar();
      if (!scenar) { rep(false, "SIM " + jmeno + ": den " + den + " nemá scenář"); return null; }
      if (den >= 2) navstivene[den] = stav.variant;
      zobrazRozhodnuti();
      let safety = 0;
      while (stav.rozhodnutiIndex < viditelnaRozhodnuti(aktualniScenar()).length) {
        if (safety++ > 10) { rep(false, "SIM " + jmeno + ": nekonečná smyčka, den " + den); return null; }
        const d = aktualniRozhodnuti();
        const i = vyber(d, stav);
        if (i < 0 || i >= d.options.length) { rep(false, "SIM " + jmeno + ": neplatný index options"); return null; }
        vyberMoznost(i);
        if (stav.rozhodnutiIndex < viditelnaRozhodnuti(aktualniScenar()).length) zobrazRozhodnuti();
      }
      denSkoncil();
      pokracujVsakrovani();
    }
    zaverTimeline(); zaverPrvni(); zaverDruha(); zaverOdpoved(); zaverOdhaleni();
    const epi = vyberEpilog();
    zaverEpilog(epi);
    zaverKonec();
    if (stav.history.length !== 35) rep(false, "SIM " + jmeno + ": history má " + stav.history.length + " (očekáváno 35)");
    rep(true, "SIM " + jmeno + ": fanousci=" + stav.fanousci + " stopa=" + stav.stopa +
      " epilog=" + epi + " cesty=" + JSON.stringify(navstivene));
    return { fans: stav.fanousci, stopa: stav.stopa, epi: epi, cesty: navstivene };
  } catch (e) {
    rep(false, "SIM " + jmeno + " vyjímka: " + (e && e.message));
    return null;
  }
}

function vyberPrvni(d) { return 0; }

function vyberMaxFans(d) {
  let best = 0, bf = -Infinity;
  d.options.forEach(function (o, i) { if (o.fans > bf) { bf = o.fans; best = i; } });
  return best;
}

function makeVyberTrace(max) {
  return function (d, stav) {
    let best = 0, bt = max ? -Infinity : Infinity;
    d.options.forEach(function (o, i) {
      const t = traceDelta(o, stav);
      if (max ? (t > bt) : (t < bt)) { bt = t; best = i; }
    });
    return best;
  };
}

function vyberMinFans(d) {
  let best = 0, bf = Infinity;
  d.options.forEach(function (o, i) { if (o.fans < bf) { bf = o.fans; best = i; } });
  return best;
}

function makeMaxTraceMinFans() {
  return function (d, stav) {
    let best = 0;
    let bt = traceDelta(d.options[0], stav), bf = d.options[0].fans;
    for (let i = 1; i < d.options.length; i++) {
      const t = traceDelta(d.options[i], stav), f = d.options[i].fans;
      if (t > bt || (t === bt && f < bf)) { bt = t; bf = f; best = i; }
    }
    return best;
  };
}

function makeRandom(seed) {
  let s = seed;
  return function (d) {
    s = (s * 1103515245 + 12345) % 2147483648;
    return Math.floor((s / 2147483648) * d.options.length);
  };
}

/* ===== beam search: dosahnutelnost všech čtyř epilogů ===== */

function scenarProDen(den, varianta) {
  return den === 1 ? DEN1 : DENY_DATA[den][varianta];
}

function flagsKlic(flags) {
  return Object.keys(flags).sort().join(",");
}

function dosahnutelneEpilogty() {
  /* Vyčerpávající BFS přes všechny možnosti všech dní.
     Stav: { den, varianta, f, s, s0, flags, scale, idx }.
     Deduplikace přesný(tuple) — stejný tuple = stejně budoucí chování,
     žádné dominance (ta by pro čtyřkvadrantové cíle nebyla korektní). */
  const nalezeno = {};
  const videne = new Set();
  let beam = [{ den: 1, varianta: null, f: 0, s: 0, s0: 0, flags: {}, scale: 0, idx: 0 }];
  let kroky = 0;
  let totalStates = 0;
  const stats = { maxS_f40: -Infinity, maxF_s50: -Infinity, maxS_all: -Infinity };

  const klic = function (st) {
    return st.den + "|" + st.varianta + "|" + flagsKlic(st.flags) + "|" + st.idx +
      "|" + st.f + "|" + st.s + "|" + st.s0 + "|" + st.scale;
  };

  while (beam.length > 0 && kroky++ < 100) {
    const next = [];
    for (let bi = 0; bi < beam.length; bi++) {
      const st = beam[bi];
      const scenar = scenarProDen(st.den, st.varianta);
      if (!scenar) continue;
      const listina = scenar.decisions.filter(function (d) {
        return (!d.if || st.flags[d.if]) && (!d.unless || !st.flags[d.unless]);
      });
      if (st.idx >= listina.length) continue;
      const d = listina[st.idx];
      for (let oi = 0; oi < d.options.length; oi++) {
        const o = d.options[oi];
        const nf = st.f + o.fans;
        const deltaS = (typeof o.trace === "number") ? o.trace : st.scale;
        const ns = st.s + deltaS;
        let nflags = st.flags;
        if (o.set) {
          nflags = {};
          for (const k in st.flags) nflags[k] = st.flags[k];
          nflags[o.set] = true;
        }
        const nscale = (typeof o.scale === "number") ? o.scale : st.scale;
        const nidx = st.idx + 1;
        if (nidx < listina.length) {
          next.push({ den: st.den, varianta: st.varianta, f: nf, s: ns, s0: st.s0, flags: nflags, scale: nscale, idx: nidx });
        } else if (st.den < 7) {
          const v2 = routuj(nf, ns - st.s0);
          next.push({ den: st.den + 1, varianta: v2, f: nf, s: ns, s0: ns, flags: nflags, scale: nscale, idx: 0 });
        } else {
          const epi = (nf >= PRAH_FANOUSKU)
            ? (ns >= PRAH_STOPY_CELKEM ? "ZRCADLO" : "ZLATÝ ÚSVIT")
            : (ns >= PRAH_STOPY_CELKEM ? "STÁLE TAM" : "TICHÝ PROUD");
          nalezeno[epi] = true;
          /* probing: jak daleko jsme od čtvrtého epilogu */
          if (nf < PRAH_FANOUSKU && ns > stats.maxS_f40) stats.maxS_f40 = ns;
          if (ns >= PRAH_STOPY_CELKEM && nf > stats.maxF_s50) stats.maxF_s50 = nf;
          if (ns > stats.maxS_all) stats.maxS_all = ns;
        }
      }
    }

    const uniq = [];
    for (let ni = 0; ni < next.length; ni++) {
      const k = klic(next[ni]);
      if (!videne.has(k)) { videne.add(k); uniq.push(next[ni]); }
    }
    totalStates += uniq.length;
    if (window.BEAM_LOG) {
      window.BEAM_LOG.push("pass " + kroky + ": next=" + next.length + " uniq=" + uniq.length + " celkem=" + totalStates);
    }
    beam = uniq;
  }
  window.__BEAM_INFO = { kroky: kroky, totalStates: totalStates };
  window.__BEAM_STATS = stats;
  return nalezeno;
}

/* Optimální „vždy tichá" cesta: f < 40 v KAŽDÉM kroku, maximalizuje
   kumulativní stopu. S rodičovskými odkazy pro rekonstrukci cesty.
   Vrací { maxS, maxF, total, kroky, popis[] }. */
function nejlepsiTichaCesta() {
  const videne = new Set();
  const klic = function (st) {
    return st.den + "|" + st.varianta + "|" + flagsKlic(st.flags) + "|" + st.idx +
      "|" + st.f + "|" + st.s + "|" + st.s0 + "|" + st.scale;
  };
  let beam = [{ den: 1, varianta: null, f: 0, s: 0, s0: 0, flags: {}, scale: 0, idx: 0, par: null, ch: -1 }];
  videne.add(klic(beam[0]));
  let best = null;
  let kroky = 0, total = 0;

  const listinaPro = function (st, scenar) {
    return scenar.decisions.filter(function (d) {
      return (!d.if || st.flags[d.if]) && (!d.unless || !st.flags[d.unless]);
    });
  };

  while (beam.length > 0 && kroky++ < 100) {
    const next = [];
    for (let bi = 0; bi < beam.length; bi++) {
      const st = beam[bi];
      const scenar = scenarProDen(st.den, st.varianta);
      if (!scenar) continue;
      const listina = listinaPro(st, scenar);
      if (st.idx >= listina.length) continue;
      const d = listina[st.idx];
      for (let oi = 0; oi < d.options.length; oi++) {
        const o = d.options[oi];
        const nf = st.f + o.fans;
        if (nf >= PRAH_FANOUSKU) continue;   // vždy ticho
        const deltaS = (typeof o.trace === "number") ? o.trace : st.scale;
        const ns = st.s + deltaS;
        let nflags = st.flags;
        if (o.set) { nflags = {}; for (const k in st.flags) nflags[k] = st.flags[k]; nflags[o.set] = true; }
        const nscale = (typeof o.scale === "number") ? o.scale : st.scale;
        const nidx = st.idx + 1;
        if (nidx < listina.length) {
          next.push({ den: st.den, varianta: st.varianta, f: nf, s: ns, s0: st.s0, flags: nflags, scale: nscale, idx: nidx, par: st, ch: oi });
        } else if (st.den < 7) {
          const v2 = routuj(nf, ns - st.s0);
          next.push({ den: st.den + 1, varianta: v2, f: nf, s: ns, s0: ns, flags: nflags, scale: nscale, idx: 0, par: st, ch: oi });
        } else {
          if (!best || ns > best.s) best = { s: ns, f: nf, stav: st, ch: oi };
        }
      }
    }
    const uniq = [];
    for (let ni = 0; ni < next.length; ni++) {
      const k = klic(next[ni]);
      if (!videne.has(k)) { videne.add(k); uniq.push(next[ni]); }
    }
    total += uniq.length;
    beam = uniq;
  }

  if (!best) return { maxS: null, maxF: null, total: total, kroky: kroky, popis: ["(žádná vždy tichá cesta)"] };

  /* Rekonstrukce: full = [S_0 … S_34]; full[k].ch = volba vedoucí do S_k. */
  const full = [];
  let t = best.stav;
  full.push(t);
  while (t && t.par) { full.push(t.par); t = t.par; }
  full.reverse();

  const popis = [];
  const krok = function (P, oi, nf, ns) {
    const scenar = scenarProDen(P.den, P.varianta);
    const listina = listinaPro(P, scenar);
    const d = listina[P.idx];
    const o = d.options[oi];
    const deltaS = (typeof o.trace === "number") ? o.trace : P.scale;
    popis.push("Den " + P.den + (P.varianta ? "/" + P.varianta : "") + " R" + (P.idx + 1) +
      " [" + (o.fans >= 0 ? "+" : "") + o.fans + "f/+" + deltaS + "t] „" + o.text + "”  → f=" + nf + " s=" + ns);
  };
  for (let k = 1; k < full.length; k++) {
    krok(full[k - 1], full[k].ch, full[k].f, full[k].s);
  }
  /* poslední volba (best.ch na S_34) */
  krok(full[full.length - 1], best.ch, best.f, best.s);

  return { maxS: best.s, maxF: best.f, total: total, kroky: kroky, popis: popis };
}

/* ===== main ===== */

function main() {
  /* schema dní */
  if (typeof DEN1 === "undefined" || !DEN1) rep(false, "DEN1 chybí");
  else ovgeriVariantu(DEN1, "DEN1");

  for (let den = 2; den <= 7; den++) {
    const data = DENY_DATA[den];
    if (!data) { rep(false, "DEN" + den + " chybí"); continue; }
    VARIANY.forEach(function (v) {
      if (!data[v]) { rep(false, "DEN" + den + " " + v + " chybí"); return; }
      ovgeriVariantu(data[v], "DEN" + den + " " + v);
    });
  }

  overZaver();
  overRouting();
  overEpilog();

  /* simulace – jen pokud jsou všechna data (DEN1 je společný, bez variant) */
  const vsech = !!DENY_DATA[1] &&
    [2, 3, 4, 5, 6, 7].every(function (den) {
      return DENY_DATA[den] && VARIANY.every(function (v) { return !!DENY_DATA[den][v]; });
    }) && typeof ZAVER !== "undefined" && !!ZAVER;

  if (!vsech) {
    rep(false, "SIMULACE přeskočeny – chybí data dní");
  } else {
    const s1 = simulate("prvni-moznost", vyberPrvni);
    const s2 = simulate("max-fanousci", vyberMaxFans);
    const s3 = simulate("max-stopa", makeVyberTrace(true));
    const s4 = simulate("min-stopa", makeVyberTrace(false));
    const s5 = simulate("random-42", makeRandom(42));
    const s6 = simulate("random-7", makeRandom(7));
    const s7 = simulate("min-fanousku", vyberMinFans);
    const s8 = simulate("max-stopa-min-fanousku", makeMaxTraceMinFans());

    const vysledky = [s1, s2, s3, s4, s5, s6, s7, s8].filter(Boolean);
    const fanHi = vysledky.some(function (r) { return r.fans >= 40; });
    const stopaHi = vysledky.some(function (r) { return r.stopa >= 50; });
    rep(fanHi, "dosáhnutelnost fanoušků ≥ 40 (práh routing/epilog)");
    rep(stopaHi, "dosáhnutelnost kumulativní stopy ≥ 50 (práh epilogu)");

    const epilogy = {};
    vysledky.forEach(function (r) { epilogy[r.epi] = true; });
    rep(!!epilogy["ZLATÝ ÚSVIT"] || !!epilogy["ZRCADLO"] || !!epilogy["TICHÝ PROUD"] || !!epilogy["STÁLE TAM"],
      "některý epilog dosažen: " + Object.keys(epilogy).join(", "));

    const cesty = {};
    vysledky.forEach(function (r) {
      Object.keys(r.cesty).forEach(function (den) { cesty[r.cesty[den]] = true; });
    });
    const vsechCest = VARIANY.every(function (v) { return cesty[v]; });
    rep(vsechCest, "routing navštívil všechny varianty: " + Object.keys(cesty).sort().join(","));

    /* beam search – definitive answering of epilogue reachability */
    const beam = dosahnutelneEpilogty();
    const vsech4 = ["ZLATÝ ÚSVIT", "ZRCADLO", "TICHÝ PROUD", "STÁLE TAM"].every(function (e) { return beam[e]; });
    rep(vsech4, "všechny 4 epilogty dosažitelné (beam search): " + (Object.keys(beam).sort().join(", ") || "žádné"));
  }

  const pre = document.getElementById("report");
  if (pre) pre.textContent = reportLines.join("\n");
}

if (!window.SKIP_MAIN) main();