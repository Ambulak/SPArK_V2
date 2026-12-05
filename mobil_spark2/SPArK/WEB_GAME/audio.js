'use strict';

/* ============================================================
   GO VIRAL 2 — zvukový modul (Web Audio API, žádné soubory)
   Všechny zvuky jsou syntetizované; hra běží i offline.
   ============================================================ */

const Sound = (() => {
  let ctx = null;
  let muted = false;
  let ambientTimer = null;
  let ambientCount = 0;

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function beep(freq, dur, type, gain, delay, slideTo) {
    const c = ensure();
    if (!c) return;
    const t0 = c.currentTime + (delay || 0);
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.12, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  function seq(notes, step, type, gain, delay0) {
    notes.forEach((f, i) => beep(f, step + 0.05, type, gain, (delay0 || 0) + i * step));
  }

  const SFX = {
    click: () => beep(620, 0.06, 'square', 0.05),
    notif: () => {
      beep(880, 0.08, 'sine', 0.09);
      beep(1175, 0.12, 'sine', 0.09, 0.09);
    },
    up: () => seq([523, 659, 784], 0.07, 'triangle', 0.11),
    down: () => seq([392, 311, 233], 0.09, 'sawtooth', 0.05),
    hype: () => seq([440, 554, 659, 880], 0.05, 'triangle', 0.08),
    tick: () => beep(1050, 0.045, 'square', 0.05),
    timeout: () => seq([330, 262, 196], 0.12, 'sawtooth', 0.08),
    catch: () => beep(1100 + Math.random() * 500, 0.07, 'triangle', 0.09),
    bad: () => beep(190, 0.2, 'sawtooth', 0.08, 0, 120),
    day: () => seq([262, 330, 392, 523], 0.13, 'sine', 0.1),
    win: () => seq([523, 659, 784, 1047, 784, 1047], 0.11, 'triangle', 0.12),
    lose: () => seq([440, 392, 330, 262, 196], 0.17, 'sawtooth', 0.07),
    doxx: () => {
      beep(220, 0.7, 'sawtooth', 0.07);
      beep(226, 0.7, 'sawtooth', 0.07, 0.02);
      beep(110, 0.9, 'sawtooth', 0.06, 0.15);
    }
  };

  function ambientChord() {
    const c = ensure();
    if (!c) return;
    const chords = [
      [220, 261.6, 329.6],
      [196, 246.9, 293.7],
      [174.6, 220, 261.6],
      [196, 246.9, 329.6]
    ];
    const chord = chords[ambientCount % chords.length];
    ambientCount++;
    const t0 = c.currentTime;
    chord.forEach((f) => {
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.016, t0 + 1.6);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 4.2);
      osc.connect(g).connect(c.destination);
      osc.start(t0);
      osc.stop(t0 + 4.3);
    });
  }

  function startAmbient() {
    if (ambientTimer || muted) return;
    ambientChord();
    ambientTimer = setInterval(ambientChord, 4200);
  }

  function stopAmbient() {
    if (ambientTimer) {
      clearInterval(ambientTimer);
      ambientTimer = null;
    }
  }

  function play(name) {
    if (muted) return;
    try {
      if (SFX[name]) SFX[name]();
    } catch (e) {
      /* zvuk je jen ochucovadlo — mlčky */
    }
  }

  function setMuted(m) {
    muted = m;
    if (m) stopAmbient();
  }

  function toggle() {
    setMuted(!muted);
    return muted;
  }

  return {
    play,
    startAmbient,
    stopAmbient,
    setMuted,
    toggle,
    isMuted: () => muted
  };
})();
