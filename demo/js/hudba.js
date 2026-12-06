/* ============================================================
   SPArK — hudba.js
   Generativní hudba přes WebAudio (žádné soubory, žádná cizí hudba).
   Skutečná skladba místo stále stejných not: akordové postupy, pad,
   basa, arpeggio, melodie (náhodná procházka po stupnici s motivem,
   který se opakuje a obměňuje), jemné bicí, ozvěna a dozvuk.
   Každá sekce (8 taktů) má jinou tóninu, postup, tempo a vzor,
   takže se hudba nikdy přesně neopakuje.

   API (window.HUDBA):
     init({ ctx: () => AudioContext|null, smi: () => bool, plus: () => bool })
     start(styl)   styl: "auto" | "klid" | "tempo" | "vecer" | "neon"
     stop(), bezi(), styl()
   ============================================================ */
(function () {
  "use strict";

  const STUPNICE = {
    dur:  [0, 2, 4, 5, 7, 9, 11],
    mol:  [0, 2, 3, 5, 7, 8, 10],
    pdur: [0, 2, 4, 7, 9],
    pmol: [0, 3, 5, 7, 10]
  };
  // postupy: [kořen v půltónech od tóniny, kvalita]
  const POSTUPY_DUR = [
    [[0, "M"], [7, "M"], [9, "m"], [5, "M"]],   // I V vi IV
    [[9, "m"], [5, "M"], [0, "M"], [7, "M"]],   // vi IV I V
    [[0, "M"], [9, "m"], [5, "M"], [7, "M"]],   // I vi IV V
    [[5, "M"], [0, "M"], [7, "M"], [9, "m"]],   // IV I V vi
    [[0, "M"], [4, "m"], [5, "M"], [7, "M"]]    // I iii IV V
  ];
  const POSTUPY_MOL = [
    [[0, "m"], [8, "M"], [3, "M"], [10, "M"]],  // i VI III VII
    [[0, "m"], [5, "m"], [8, "M"], [7, "M"]],   // i iv VI V
    [[0, "m"], [10, "M"], [8, "M"], [10, "M"]], // i VII VI VII
    [[9 - 9, "m"], [3, "M"], [10, "M"], [5, "m"]]
  ];
  const AKORD = { M: [0, 4, 7, 11], m: [0, 3, 7, 10] };

  // styl: tempo (BPM), vrstvy, zvuky
  const STYLY = {
    klid:  { bpm: [74, 84],  mol: 0.25, pad: 1, bas: 1, arp: 8,  mel: 0.5,  bici: 0,  arpVlna: "triangle", melVlna: "sine",     padVlna: "triangle", vol: 1 },
    vecer: { bpm: [60, 70],  mol: 0.5,  pad: 1, bas: 1, arp: 8,  mel: 0.35, bici: 0,  arpVlna: "sine",     melVlna: "triangle", padVlna: "sine",     vol: 1, sedm: true },
    tempo: { bpm: [100, 114], mol: 0.2, pad: 1, bas: 2, arp: 16, mel: 0.75, bici: 2,  arpVlna: "triangle", melVlna: "square",   padVlna: "triangle", vol: 0.9 },
    rano:  { bpm: [84, 94],  mol: 0.05, pad: 1, bas: 1, arp: 8,  mel: 0.6,  bici: 0,  arpVlna: "triangle", melVlna: "triangle", padVlna: "triangle", vol: 1, svetle: 1 },
  noc:   { bpm: [50, 58],  mol: 0.8,  pad: 1, bas: 1, arp: 8,  mel: 0.22, bici: 0,  arpVlna: "sine",     melVlna: "sine",     padVlna: "sine",     vol: 0.9, sedm: true },
  neon:  { bpm: [94, 108], mol: 0.45, pad: 1, bas: 2, arp: 16, mel: 0.6,  bici: 1,  arpVlna: "sawtooth", melVlna: "sawtooth", padVlna: "sawtooth", vol: 0.7, filtr: 1500 }
  };
  // Automatický výběr stylu podle části dne ve hře (čas aktuální scény).
  const PODLE_DNE = {
    rano:     ["rano", "rano", "klid"],              // 5–10: svěží, jasný start
    den:      ["tempo", "klid", "tempo", "neon"],    // 10–17: živé tempo
    podvecer: ["klid", "vecer", "klid"],             // 17–20: zklidnění
    vecer:    ["vecer", "vecer", "klid"],            // 20–23: teplé akordy
    noc:      ["noc", "noc", "vecer"]                // 23–5: pomalu a tiše
  };

  let cfg = null, ctx = null, busy = null;
  let timer = null, mod = null;      // mod = stav aktuální sekce
  let pozadovanyStyl = "auto", posledniSekce = null, vynutitZmenu = false, poslednichStyl = null;

  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

  // ---------- zvukový řetězec: dry + ozvěna + dozvuk ----------
  function postavSit(c) {
    const master = c.createGain(); master.gain.value = 0.42;
    const komp = c.createDynamicsCompressor();
    komp.threshold.value = -20; komp.ratio.value = 4; komp.attack.value = 0.01; komp.release.value = 0.25;
    master.connect(komp); komp.connect(c.destination);

    const dry = c.createGain(); dry.gain.value = 1; dry.connect(master);

    // ozvěna (feedback delay)
    const del = c.createDelay(1.0); del.delayTime.value = 0.375;
    const fb = c.createGain(); fb.gain.value = 0.32;
    const delFiltr = c.createBiquadFilter(); delFiltr.type = "lowpass"; delFiltr.frequency.value = 2400;
    const delOut = c.createGain(); delOut.gain.value = 0.35;
    del.connect(delFiltr); delFiltr.connect(fb); fb.connect(del); delFiltr.connect(delOut); delOut.connect(master);
    const sendDel = c.createGain(); sendDel.gain.value = 1; sendDel.connect(del);

    // dozvuk (konvoluce s generovaným impulsem)
    const conv = c.createConvolver();
    const delka = Math.floor(c.sampleRate * 2.4), imp = c.createBuffer(2, delka, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = imp.getChannelData(ch);
      for (let i = 0; i < delka; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / delka, 2.6);
    }
    conv.buffer = imp;
    const revOut = c.createGain(); revOut.gain.value = 0.38;
    conv.connect(revOut); revOut.connect(master);
    const sendRev = c.createGain(); sendRev.gain.value = 1; sendRev.connect(conv);

    // šum pro bicí
    const sumB = c.createBuffer(1, Math.floor(c.sampleRate * 0.5), c.sampleRate);
    const sd = sumB.getChannelData(0);
    for (let i = 0; i < sd.length; i++) sd[i] = Math.random() * 2 - 1;

    return { master, dry, sendDel, sendRev, sumB };
  }

  // ---------- syntéza ----------
  function nota(f, t, dur, vlna, vol, o) {
    o = o || {};
    const osc = ctx.createOscillator(), g = ctx.createGain(), filtr = ctx.createBiquadFilter();
    osc.type = vlna; osc.frequency.value = f;
    if (o.detune) osc.detune.value = o.detune;
    filtr.type = "lowpass"; filtr.frequency.value = o.filtr || 4200; filtr.Q.value = 0.5;
    const a = o.attack || 0.01, r = o.release || Math.min(0.5, dur * 0.6);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + a);
    g.gain.setValueAtTime(vol, t + Math.max(a, dur - r));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + r * 0.3);
    osc.connect(filtr); filtr.connect(g);
    g.connect(busy.dry);
    if (o.del) { const s = ctx.createGain(); s.gain.value = o.del; g.connect(s); s.connect(busy.sendDel); }
    if (o.rev) { const s = ctx.createGain(); s.gain.value = o.rev; g.connect(s); s.connect(busy.sendRev); }
    osc.start(t); osc.stop(t + dur + r + 0.05);
  }
  function kick(t, v) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    o.connect(g); g.connect(busy.dry); o.start(t); o.stop(t + 0.3);
  }
  function sum(t, dur, typ, frek, v, rev) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = busy.sumB; f.type = typ; f.frequency.value = frek; f.Q.value = 0.8;
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(busy.dry);
    if (rev) { const r = ctx.createGain(); r.gain.value = rev; g.connect(r); r.connect(busy.sendRev); }
    s.start(t); s.stop(t + dur + 0.02);
  }

  // ---------- skladba: nová sekce ----------
  function novaSekce() {
    let nazev = pozadovanyStyl;
    if (nazev === "auto") {
      let cast = "den";
      try { cast = (cfg.cast && cfg.cast()) || "den"; } catch (e) { /* výchozí */ }
      const povol = (PODLE_DNE[cast] || PODLE_DNE.den).filter((n) => n !== "neon" || (cfg.plus && cfg.plus()));
      // ať dvě sekce po sobě nejsou stejný styl, pokud je z čeho vybírat
      const jine = povol.filter((n) => n !== poslednichStyl);
      nazev = pick(jine.length ? jine : povol);
      poslednichStyl = nazev;
    }
    const st = STYLY[nazev] || STYLY.klid;
    const mol = Math.random() < st.mol;
    const postup = pick(mol ? POSTUPY_MOL : POSTUPY_DUR);
    // tónina: C3..B3, ale aby sekce po sobě nebyly ve stejné
    let tonina = Math.floor(rnd(0, 12));
    if (posledniSekce && Math.abs(tonina - posledniSekce.tonina) < 2) tonina = (tonina + 5) % 12;
    const bpm = rnd(st.bpm[0], st.bpm[1]);
    const stup = STUPNICE[mol ? "pmol" : "pdur"];
    const stupMel = STUPNICE[mol ? "mol" : "dur"];
    // motiv melodie: 16 šestnáctin, hodnoty = stupeň v pentonice (nebo null)
    const motiv = [];
    let poz = Math.floor(rnd(1, 4));
    for (let i = 0; i < 16; i++) {
      const silny = i % 4 === 0;
      if (Math.random() < (silny ? st.mel + 0.15 : st.mel * 0.55) && (i % 2 === 0 || Math.random() < 0.4)) {
        poz = Math.max(-2, Math.min(7, poz + pick([-2, -1, -1, 0, 1, 1, 2])));
        motiv.push(poz);
      } else motiv.push(null);
    }
    const arpVzory = [[0, 1, 2, 1], [0, 2, 1, 2], [0, 1, 2, 3], [2, 1, 0, 1], [0, 3, 2, 1, 0, 1, 2, 3]];
    const sekce = {
      nazev, st, mol, postup, tonina, bpm, stup, stupMel, motiv,
      arpVzor: pick(arpVzory), arpOkt: Math.random() < 0.5 ? 12 : 0,
      basVzor: pick([[0, 6, 8, 14], [0, 3, 8, 11], [0, 8], [0, 6, 10, 12]]),
      bici: st.bici ? pick([
        { kick: [0, 8], hat: [2, 6, 10, 14], clap: [4, 12] },
        { kick: [0, 6, 8, 14], hat: [0, 2, 4, 6, 8, 10, 12, 14], clap: [4, 12] },
        { kick: [0, 10], hat: [4, 12], clap: [8] }
      ]) : null,
      takt: 0, krok: 0, taktu: pick([8, 8, 8, 4]),
      dalsi: 0
    };
    posledniSekce = sekce;
    return sekce;
  }

  function akordTony(sekce, akord) {
    const k = AKORD[akord[1]];
    const zaklad = 48 + sekce.tonina + akord[0];     // oktáva C3
    const tony = k.slice(0, sekce.st.sedm ? 4 : 3).map((x) => zaklad + x);
    return { zaklad, tony, kvalita: akord[1] };
  }

  // nejbližší tón akordu k výšce (v půltónech), pro melodii na silné době
  function kAkordu(m, tony) {
    let nej = m, d = 99;
    for (const t of tony) for (let o = -24; o <= 24; o += 12) {
      const x = t + o; if (Math.abs(x - m) < d) { d = Math.abs(x - m); nej = x; }
    }
    return nej;
  }

  function planujKrok(sekce, t, dur16) {
    const st = sekce.st, s = sekce.krok % 16, takt = sekce.takt;
    const akord = akordTony(sekce, sekce.postup[takt % sekce.postup.length]);
    const v = st.vol;

    if (s === 0) {
      // pad: tři mírně rozladěné hlasy, pomalý nástup
      const delkaTaktu = dur16 * 16;
      akord.tony.forEach((m, i) => {
        nota(mtof(m + 12), t, delkaTaktu, st.padVlna, 0.05 * v, { attack: 0.5, release: 0.9, detune: (i - 1) * 7, filtr: st.filtr || 1300, rev: 0.7 });
      });
    }
    // basa
    if (st.bas) {
      const stopy = sekce.basVzor;
      if (stopy.indexOf(s) >= 0) {
        const delka = s === 0 ? dur16 * 6 : dur16 * 3;
        nota(mtof(akord.zaklad - 12 + (s === 8 && Math.random() < 0.3 ? 7 : 0)), t, delka, "sine", 0.2 * v, { attack: 0.02, release: 0.15, filtr: 500 });
      }
    }
    // arpeggio
    const krokArp = st.arp === 16 ? 1 : 2;
    if (s % krokArp === 0) {
      const vzor = sekce.arpVzor, idx = vzor[(s / krokArp) % vzor.length];
      const ton = akord.tony[idx % akord.tony.length] + 12 + sekce.arpOkt + (idx >= akord.tony.length ? 12 : 0);
      const akcent = s % 4 === 0 ? 1 : 0.7;
      if (Math.random() < 0.92) nota(mtof(ton), t, dur16 * 1.6, st.arpVlna, 0.06 * v * akcent, { attack: 0.005, release: 0.2, filtr: st.filtr || 3200, del: 0.5, rev: 0.4 });
    }
    // melodie
    let m = sekce.motiv[s];
    if (m !== null && m !== undefined) {
      // po prvním taktu se motiv mírně obměňuje
      if (takt % 4 === 3 && Math.random() < 0.35) m += pick([-1, 1]);
      const stup = sekce.stup;
      const oktava = Math.floor(m / stup.length), cast = ((m % stup.length) + stup.length) % stup.length;
      let hMid = 60 + sekce.tonina + stup[cast] + 12 * oktava;
      if (s % 8 === 0) hMid = kAkordu(hMid, akord.tony.map((x) => x + 12));
      const dlouha = (s % 4 === 0) ? dur16 * 3.2 : dur16 * 1.7;
      nota(mtof(hMid), t, dlouha, st.melVlna, 0.07 * v, { attack: 0.02, release: 0.35, filtr: st.filtr || 2600, del: 0.6, rev: 0.6 });
    }
    // bicí
    if (sekce.bici) {
      const b = sekce.bici;
      if (b.kick.indexOf(s) >= 0) kick(t, 0.5 * v);
      if (b.hat.indexOf(s) >= 0) sum(t, 0.05, "highpass", 7500, 0.05 * v);
      if (b.clap.indexOf(s) >= 0) sum(t, 0.14, "bandpass", 1800, 0.12 * v, 0.3);
    }
  }

  // ---------- plánovač ----------
  let dalsiCas = 0;
  function tik() {
    if (!ctx || !mod) return;
    if (cfg.smi && !cfg.smi()) { dalsiCas = ctx.currentTime + 0.1; return; }    // ticho (vypnutý zvuk / vybitá baterie)
    if (ctx.state === "suspended") { try { ctx.resume(); } catch (e) { /* nic */ } return; }
    while (dalsiCas < ctx.currentTime + 0.25) {
      const dur16 = 60 / mod.bpm / 4;
      if (dalsiCas < ctx.currentTime) dalsiCas = ctx.currentTime + 0.05;
      try { planujKrok(mod, dalsiCas, dur16); } catch (e) { /* hudba je nepovinná */ }
      dalsiCas += dur16;
      mod.krok++;
      if (mod.krok % 16 === 0) {
        mod.takt++;
        if (mod.takt >= mod.taktu || (vynutitZmenu && pozadovanyStyl === "auto")) { vynutitZmenu = false; mod = novaSekce(); }
      }
    }
  }

  function start(styl) {
    stop();
    try { ctx = cfg && cfg.ctx(); } catch (e) { ctx = null; }
    if (!ctx) return false;
    if (!busy || busy.ctx !== ctx) { busy = postavSit(ctx); busy.ctx = ctx; }
    pozadovanyStyl = styl || "auto";
    posledniSekce = null; poslednichStyl = null; vynutitZmenu = false;
    mod = novaSekce();
    dalsiCas = ctx.currentTime + 0.1;
    timer = setInterval(tik, 60);
    tik();
    return true;
  }
  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
    mod = null;
  }

  window.HUDBA = {
    init(c) { cfg = c; },
    start, stop,
    bezi() { return !!timer; },
    // změnila se část dne: nová sekce začne na konci aktuálního taktu (bez useknutí)
    castDne() { vynutitZmenu = true; },
    styl() { return pozadovanyStyl; }
  };
})();
