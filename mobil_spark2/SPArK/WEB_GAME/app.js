'use strict';

/* ============================================================
   GO VIRAL 2 — simulátor digitální stopy
   - 4 dny × 7–8 situací, minihry, náhodné události,
     návraty důsledků (callbacky) a 7 zakončení,
   - skrytá digitální stopa + viditelná virální hype,
   - bleskové rozhodování s časomírou a „panic“ výpadky,
   - data ze složky "scenare" (fetch přes server,
     zrcadlo pribeh.js pro spuštění dvojklikem),
   - offline: žádné CDN, zvuky z Web Audio API.
   ============================================================ */

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rnd = (arr) => arr[Math.floor(Math.random() * arr.length)];

const SCREEN_NAMES = ['start', 'day', 'game', 'summary', 'finale', 'error'];
const SCREENS = SCREEN_NAMES.map((n) => $(`screen-${n}`));

const FANS = [
  ['misi.film', '🦊'],
  ['zuzka.vlog', '🦄'],
  ['tom_takes', '🐸'],
  ['lenka_official', '🦉'],
  ['pepa_reels', '🐯'],
  ['kreativni_krysa', '🐹'],
];

const AVATARS = ['🦊', '🐼', '🦄', '🐸', '🐯', '🦉', '🐹', '🐰'];

const MINI_NAMES = {
  laiky: 'Chyť lajky',
  komentare: 'Bleskové komentáře',
  boti: 'Fany vs. boti'
};

const UNLOCKS = [
  { id: 'stories', at: 500, icon: '📸', label: 'Stories' },
  { id: 'live', at: 1500, icon: '📡', label: 'Live (+10 % hype)' },
  { id: 'collab', at: 3000, icon: '🤝', label: 'Collab' },
  { id: 'shop', at: 5000, icon: '🛍️', label: 'Shop' }
];

let D = null; // načtená data (scenář)
let S = null; // stav hry

/* ---------------- pomůcky ---------------- */

function showScreen(name) {
  SCREEN_NAMES.forEach((n, i) => SCREENS[i].classList.toggle('hidden', n !== name));
}

function normalizeNick(raw) {
  let nick = (raw || '').trim().replace(/\s+/g, '_');
  if (!nick) nick = 'ja';
  if (!nick.startsWith('@')) nick = '@' + nick;
  return nick;
}

function freshState(nick) {
  return {
    nick,
    fame: D.meta.startFame,
    hype: D.meta.startHype,
    footprint: 0,
    doxxed: false,
    leaks: [],
    maxFpSum: 0,
    dayIdx: 0,
    slotIdx: 0,
    pending: [],
    usedEvents: [],
    playedCbs: [],
    results: { situations: 0, risky: 0, panics: 0 },
    dayFameStart: 0,
    dayRisky: 0,
    newUnlocks: [],
    unlocks: { stories: false, live: false, collab: false, shop: false }
  };
}

function hypeMult() {
  if (S.hype < 30) return 0.6;
  if (S.hype >= 70) return 1.5;
  return 1;
}

function hypeLabel() {
  if (S.hype < 20) return 'spící 😴';
  if (S.hype < 45) return 'roztápí se 🙂';
  if (S.hype < 75) return 'rozjetá 😍';
  return 'EXPLODUJE 🤯';
}

/* ---------------- načítání dat ---------------- */

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Nepodařilo se načíst „${url}“ (HTTP ${res.status}).`);
  return res.json();
}

async function fetchJsonOrNull(url) {
  const res = await fetch(url);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Nepodařilo se načíst „${url}“ (HTTP ${res.status}).`);
  return res.json();
}

async function loadScenariosViaFetch() {
  // volitelný manifest scenare/index.json: { "files": ["a.json", "b.json"] }
  const manifest = await fetchJsonOrNull('scenare/index.json');
  if (manifest) {
    const files = Array.isArray(manifest) ? manifest : manifest.files;
    if (!Array.isArray(files) || !files.length) {
      throw new Error('soubor scenare/index.json neobsahuje seznam souborů.');
    }
    const merged = { meta: null, dny: [], situace: {}, udalosti: [], callbacky: [], zaveri: [] };
    for (const file of files) {
      const part = await fetchJson(`scenare/${file}`);
      if (part.meta) merged.meta = part.meta;
      if (Array.isArray(part.dny)) merged.dny.push(...part.dny);
      if (part.situace) Object.assign(merged.situace, part.situace);
      if (Array.isArray(part.udalosti)) merged.udalosti.push(...part.udalosti);
      if (Array.isArray(part.callbacky)) merged.callbacky.push(...part.callbacky);
      if (Array.isArray(part.zaveri)) merged.zaveri.push(...part.zaveri);
    }
    return merged;
  }
  return fetchJson('scenare/pribeh.json');
}

/** Načtení přes <script> tag — funguje i z file:// (dvojklik). */
function loadScenariosViaScript() {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'scenare/pribeh.js';
    s.onload = () => {
      const data = window.SPARK_SCENARE_PRIBEH;
      if (!data) {
        reject(new Error('soubor scenare/pribeh.js nenese data (chybí proměnná SPARK_SCENARE_PRIBEH).'));
        return;
      }
      delete window.SPARK_SCENARE_PRIBEH;
      resolve(data);
    };
    s.onerror = () => reject(new Error('Nepodařilo se načíst scenare/pribeh.js.'));
    document.head.appendChild(s);
  });
}

async function loadScenarios() {
  if (location.protocol === 'file:') return loadScenariosViaScript();
  try {
    return await loadScenariosViaFetch();
  } catch (err) {
    try {
      return await loadScenariosViaScript();
    } catch (_) {
      throw err;
    }
  }
}

function validateData(data) {
  if (!data || !Array.isArray(data.dny) || data.dny.length < 1) {
    throw new Error('Data mají starý formát — hra vyžaduje verzi 2 (pole „dny“).');
  }
  if (!data.meta) data.meta = { startFame: 100, startHype: 25, kritickaStopa: 100 };
  if (!data.situace) throw new Error('Chybí pole „situace“.');
  for (const day of data.dny) {
    for (const slot of day.slots || []) {
      if (slot.typ === 'situace' && !data.situace[slot.id]) {
        throw new Error(`Den ${day.den}: chybí situace „${slot.id}“.`);
      }
    }
  }
  for (const k of ['udalosti', 'callbacky', 'zaveri']) {
    if (!Array.isArray(data[k])) throw new Error(`Chybí pole „${k}“.`);
  }
  return data;
}

/* ---------------- UI: lišta, hype, odemčení, efekty ---------------- */

function updateHypeUI() {
  const fill = $('hype-fill');
  fill.style.width = S.hype + '%';
  fill.classList.toggle('hot', S.hype >= 70);
  $('hype-state').textContent = hypeLabel();
  $('mood').textContent = S.hype < 20 ? '😴' : S.hype < 45 ? '🙂' : S.hype < 75 ? '😍' : '🤯';
}

function updateUnlocksUI() {
  $('unlocks').textContent = UNLOCKS.filter((u) => S.unlocks[u.id]).map((u) => u.icon).join(' ');
}

function checkUnlocks() {
  for (const u of UNLOCKS) {
    if (!S.unlocks[u.id] && S.fame >= u.at) {
      S.unlocks[u.id] = true;
      S.newUnlocks.push(`${u.icon} ${u.label}`);
      notify(u.icon, `Odemčeno: ${u.label}!`);
      Sound.play('hype');
    }
  }
  updateUnlocksUI();
}

function animateFame(el, from, to, delta) {
  el.classList.remove('fame-up', 'fame-down');
  void el.offsetWidth;
  if (delta > 0) el.classList.add('fame-up');
  else if (delta < 0) el.classList.add('fame-down');
  const dur = 750;
  const t0 = performance.now();
  (function frame(t) {
    const p = Math.min(1, (t - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(from + (to - from) * eased).toLocaleString('cs-CZ');
    if (p < 1) requestAnimationFrame(frame);
  })(t0);
}

function burst(xPct, yPct, emojis, n) {
  const phone = $('phone');
  for (let i = 0; i < n; i++) {
    const p = document.createElement('span');
    p.className = 'particle';
    p.textContent = rnd(emojis);
    p.style.left = xPct + '%';
    p.style.top = yPct + '%';
    p.style.setProperty('--dx', (Math.random() * 130 - 65).toFixed(0) + 'px');
    p.style.setProperty('--dy', (-40 - Math.random() * 90).toFixed(0) + 'px');
    phone.appendChild(p);
    setTimeout(() => p.remove(), 950);
  }
}

let bannerTimer = null;
function notify(icon, text) {
  const b = $('notif-banner');
  $('notif-banner-icon').textContent = icon;
  $('notif-banner-text').textContent = text;
  b.classList.remove('hidden');
  b.style.animation = 'none';
  void b.offsetWidth;
  b.style.animation = '';
  Sound.play('notif');
  if (bannerTimer) clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => b.classList.add('hidden'), 2600);
}

/* ---------------- časomíra ---------------- */

let timerRaf = null;
let timerWrap = null;

function startTimer(seconds, onExpire) {
  const bar = $('timer-bar');
  if (!bar) return;
  const t0 = performance.now();
  const total = seconds * 1000;
  let last = seconds + 1;
  function frame(t) {
    const left = Math.max(0, total - (t - t0));
    bar.style.width = (left / total * 100) + '%';
    if (left < total * 0.4) bar.classList.add('danger');
    const s = Math.ceil(left / 1000);
    if (s < last && s <= 3 && s >= 1) {
      Sound.play('tick');
      last = s;
    }
    if (left <= 0) {
      timerRaf = null;
      onExpire();
      return;
    }
    timerRaf = requestAnimationFrame(frame);
  }
  timerRaf = requestAnimationFrame(frame);
}

function cancelTimer() {
  if (timerRaf) {
    cancelAnimationFrame(timerRaf);
    timerRaf = null;
  }
  if (timerWrap) {
    timerWrap.classList.add('hidden');
    timerWrap = null;
  }
}

/* ---------------- herní smyčka ---------------- */

function updateProgress() {
  const day = D.dny[S.dayIdx];
  const total = day.slots.length;
  const cur = Math.min(S.slotIdx + 1, total);
  $('progress-fill').style.width = (Math.min(S.slotIdx, total) / total * 100) + '%';
  $('progress-label').textContent = `DEN ${day.den} · ${cur} / ${total}`;
}

function nextSlot() {
  if (S.pending.length) {
    runSlot(S.pending.shift());
    return;
  }
  const day = D.dny[S.dayIdx];
  if (S.slotIdx >= day.slots.length) {
    showSummary();
    return;
  }
  const slot = day.slots[S.slotIdx];
  if (slot.typ === 'situace') {
    const sit = D.situace[slot.id];
    if (!sit) {
      S.slotIdx++;
      nextSlot();
      return;
    }
    if (sit.condition) {
      const ok =
        (!sit.condition.leak || S.leaks.some((l) => l.id === sit.condition.leak)) &&
        (!sit.condition.minFame || S.fame >= sit.condition.minFame);
      if (!ok) {
        S.slotIdx++;
        nextSlot();
        return;
      }
    }
    runSlot({ typ: 'situace', sit });
  } else if (slot.typ === 'minihra') {
    runSlot({ typ: 'minihra', id: slot.id });
  } else if (slot.typ === 'udalost') {
    const ev = pickEvent(day.den);
    if (!ev) {
      S.slotIdx++;
      nextSlot();
      return;
    }
    runSlot({ typ: 'udalost', ev });
  } else {
    S.slotIdx++;
    nextSlot();
  }
}

function pickEvent(den) {
  const pool = D.udalosti.filter(
    (e) =>
      (!Array.isArray(e.dny) || e.dny.includes(den)) &&
      (!e.minFame || S.fame >= e.minFame) &&
      !S.usedEvents.includes(e.id)
  );
  if (!pool.length) return null;
  const ev = rnd(pool);
  S.usedEvents.push(ev.id);
  return ev;
}

function afterSlot(kind) {
  if (kind !== 'mini') {
    S.hype = clamp(S.hype - 8, 0, 100);
    updateHypeUI();
  }
  checkUnlocks();
  // návrat důsledků: callback, který odpovídá dni, pozici a tvým únikům
  const day = D.dny[S.dayIdx];
  for (const cb of D.callbacky) {
    if (S.playedCbs.includes(cb.id)) continue;
    if (cb.den !== day.den) continue;
    if (cb.poSlotu !== S.slotIdx) continue;
    if (!cb.needLeak.some((id) => S.leaks.some((l) => l.id === id))) continue;
    S.playedCbs.push(cb.id);
    S.pending.unshift({ typ: 'callback', cb });
    break;
  }
  S.slotIdx++;
  nextSlot();
}

function runSlot(slot) {
  cancelTimer();
  const area = $('slot-area');
  area.innerHTML = '';
  updateProgress();
  if (slot.typ === 'situace') {
    renderSituation(slot.sit, 'situace');
  } else if (slot.typ === 'callback') {
    renderSituation(slot.cb, 'callback', '⚠️ Něco se vrací…');
  } else if (slot.typ === 'udalost') {
    renderSituation(slot.ev, 'event', '⚡ Událost');
  } else if (slot.typ === 'doxx') {
    renderDoxx();
  } else if (slot.typ === 'minihra') {
    runMini(slot.id);
  }
}

function makeCard(title, desc, emoji, label) {
  const wrap = document.createElement('div');
  if (label) {
    const lab = document.createElement('div');
    lab.className = 'slot-label';
    lab.textContent = label;
    wrap.appendChild(lab);
  }
  const card = document.createElement('div');
  card.className = 'scenario-card';
  const media = document.createElement('div');
  media.className = 'scenario-media';
  const em = document.createElement('span');
  em.className = 'scene-emoji';
  em.textContent = emoji || '📸';
  media.appendChild(em);
  const body = document.createElement('div');
  body.className = 'scenario-body';
  const h2 = document.createElement('h2');
  h2.textContent = title;
  const p = document.createElement('p');
  p.textContent = desc;
  body.append(h2, p);
  card.append(media, body);
  wrap.appendChild(card);
  return wrap;
}

function makeChoices(choices, onPick) {
  const box = document.createElement('div');
  box.className = 'choices';
  choices.forEach((c, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'choice';
    const key = document.createElement('span');
    key.className = 'choice-key';
    key.textContent = 'ABCD'[i] || '?';
    const text = document.createElement('span');
    text.className = 'choice-text';
    text.textContent = c.text;
    btn.append(key, text);
    btn.addEventListener('click', () => {
      if (box.classList.contains('locked')) return;
      cancelTimer();
      box.classList.add('locked');
      btn.classList.add('selected');
      onPick(c, btn);
    });
    box.appendChild(btn);
  });
  return box;
}

function renderSituation(sit, kind, label) {
  const area = $('slot-area');
  area.appendChild(makeCard(sit.title, sit.description, sit.emoji, label));

  if (sit.timed && sit.panic) {
    const wrap = document.createElement('div');
    wrap.className = 'timer-wrap';
    wrap.innerHTML =
      '<div class="timer-bar-track"><div class="timer-bar" id="timer-bar"></div></div>' +
      '<div class="timer-label">⏱️ Rozhodni se rychle — jinak to dopadne „panic“!</div>';
    area.appendChild(wrap);
    timerWrap = wrap;
  }

  const box = makeChoices(sit.choices, (c) => {
    applyChoice(sit, c, false, kind);
  });
  area.appendChild(box);

  if (sit.timed && sit.panic) {
    startTimer(sit.timeLimit, () => {
      if (box.classList.contains('locked')) return;
      box.classList.add('locked');
      Sound.play('timeout');
      applyChoice(sit, sit.panic, true, kind);
    });
  }
}

function renderDoxx() {
  const area = $('slot-area');
  area.appendChild(
    makeCard(
      'Internet ví moc',
      'Tvoje digitální stopa překročila kritickou hranici. Někdo složil dílky dohromady — adresa, rutina, termíny. Co uděláš teď, už se nezmění. Tvůj konec je rozhodnutý: DOXX.',
      '🚨',
      '🚨 KRITICKÝ MOMENT'
    )
  );
  const box = makeChoices(
    [
      {
        text: 'Smazat účet a zmizet',
        fameDelta: -200,
        hypeDelta: -20,
        footprintDelta: 0,
        leakLog: null,
        feedback: 'Účet je pryč. Stopy ne.'
      },
      {
        text: 'Bojovat dál — mám přece nic na schovávání',
        fameDelta: 100,
        hypeDelta: 10,
        footprintDelta: 0,
        leakLog: null,
        feedback: 'Odvážně. A trochu už pozdě.'
      }
    ],
    (c) => applyChoice({ title: 'Internet ví moc', choices: [] }, c, false, 'doxx')
  );
  area.appendChild(box);
}

/* ---------------- volba a její účinky ---------------- */

function applyChoice(sit, c, isPanic, kind) {
  const mult = hypeMult();
  const fameDelta = c.fameDelta > 0 ? Math.round(c.fameDelta * mult) : c.fameDelta;
  const oldFame = S.fame;
  S.fame = Math.max(0, S.fame + fameDelta);

  const hypeGain = Math.round((c.hypeDelta || 0) * (S.unlocks.live ? 1.1 : 1));
  S.hype = clamp(S.hype + hypeGain, 0, 100);

  const fp = c.footprintDelta || 0;
  if (fp > 0) {
    S.footprint += fp;
    S.results.risky++;
    S.dayRisky++;
    if (c.leakLog) {
      S.leaks.push({ id: c.leakId || null, text: c.leakLog, scene: sit.title, den: S.dayIdx + 1 });
    }
  }

  S.results.situations++;
  const fps = sit.choices.map((x) => x.footprintDelta || 0);
  if (sit.panic) fps.push(sit.panic.footprintDelta || 0);
  S.maxFpSum += Math.max(...(fps.length ? fps : [0]));
  if (isPanic) S.results.panics++;

  // zvuk a efekty
  Sound.play(fameDelta > 0 ? 'up' : fameDelta < 0 ? 'down' : 'click');
  if (hypeGain >= 15) Sound.play('hype');
  if (fameDelta >= 400) burst(80, 12, ['❤️', '⭐', '💜'], 10);
  animateFame($('fame-count'), oldFame, S.fame, fameDelta);
  updateHypeUI();
  checkUnlocks();

  // překročení kritické stopy
  if (!S.doxxed && S.footprint > D.meta.kritickaStopa) {
    S.doxxed = true;
    S.pending.unshift({ typ: 'doxx' });
    Sound.play('doxx');
    setTimeout(() => notify('🚨', 'Internet začíná skládat dílky dohromady…'), 500);
  }

  showFeedback(c, fameDelta, hypeGain, mult, kind);
}

function showFeedback(c, fameDelta, hypeGain, mult, kind) {
  const area = $('slot-area');
  const [name, emoji] = rnd(FANS);

  const fb = document.createElement('div');
  fb.className = 'feedback';

  const notif = document.createElement('div');
  notif.className = 'notif';
  const nav = document.createElement('div');
  nav.className = 'notif-avatar';
  nav.textContent = emoji;
  const main = document.createElement('div');
  main.className = 'notif-main';
  const head = document.createElement('div');
  head.className = 'notif-head';
  head.innerHTML = '<span class="notif-user"></span><span class="notif-dot">·</span><span class="notif-time">právě teď</span>';
  head.querySelector('.notif-user').textContent = name;
  const txt = document.createElement('div');
  txt.className = 'notif-text';
  txt.textContent = c.feedback;
  main.append(head, txt);
  notif.append(nav, main);
  fb.appendChild(notif);

  const row = document.createElement('div');
  row.className = 'delta-row';
  const chip = document.createElement('div');
  chip.className = 'fame-delta ' + (fameDelta > 0 ? 'up' : fameDelta < 0 ? 'down' : 'zero');
  chip.textContent = fameDelta > 0 ? `+${fameDelta.toLocaleString('cs-CZ')}` : fameDelta < 0 ? `−${Math.abs(fameDelta)}` : '±0';
  row.appendChild(chip);
  if (hypeGain !== 0) {
    const hc = document.createElement('div');
    hc.className = 'hype-delta' + (hypeGain < 0 ? ' down' : '');
    hc.textContent = `🔥 ${hypeGain > 0 ? '+' : ''}${hypeGain}`;
    row.appendChild(hc);
  }
  if (mult !== 1) {
    const rt = document.createElement('div');
    rt.className = 'reach-tag';
    rt.textContent = mult < 1 ? 'slabý dosah ×0.6' : 'VIRÁLNÍ dosah ×1.5';
    row.appendChild(rt);
  }
  fb.appendChild(row);

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn-primary btn-block';
  btn.textContent = 'Pokračovat';
  btn.addEventListener('click', () => {
    Sound.play('click');
    afterSlot(kind);
  });
  fb.appendChild(btn);

  area.appendChild(fb);
  area.scrollTop = area.scrollHeight;
}

/* ---------------- minihry ---------------- */

function spawnItem(field, emoji, cls, durMs, topPct) {
  const el = document.createElement('span');
  el.className = 'mg-item ' + cls;
  el.textContent = emoji;
  el.style.left = (4 + Math.random() * 82).toFixed(0) + '%';
  el.style.top = topPct + '%';
  el.style.setProperty('--dur', durMs + 'ms');
  field.appendChild(el);
  el.addEventListener('animationend', () => el.remove());
  return el;
}

function showMiniResult(card, big, html, onDone) {
  const old = card.querySelector('.minigame-field') || card.querySelector('.minigame-comment');
  if (old) old.remove();
  const res = document.createElement('div');
  res.className = 'minigame-result';
  const b = document.createElement('div');
  b.className = 'big';
  b.textContent = big;
  const p = document.createElement('p');
  p.innerHTML = html;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn-primary';
  btn.textContent = 'Pokračovat';
  btn.addEventListener('click', () => {
    Sound.play('click');
    onDone();
  });
  res.append(b, p, btn);
  card.appendChild(res);
}

function runMini(id) {
  const area = $('slot-area');
  const card = document.createElement('div');
  card.className = 'minigame-card';
  card.innerHTML =
    '<div class="minigame-head"><h3></h3><span class="minigame-score">0</span></div>' +
    '<div class="minigame-timer"><div class="minigame-timer-fill"></div></div>';
  card.querySelector('h3').textContent = MINI_NAMES[id];
  area.appendChild(card);
  const done = () => afterSlot('mini');

  if (id === 'laiky') miniLaiky(card, done);
  else if (id === 'komentare') miniKomentare(card, done);
  else if (id === 'boti') miniBoti(card, done);
  else done();
}

function miniLaiky(card, done) {
  const field = document.createElement('div');
  field.className = 'minigame-field';
  field.title = 'Chyť co se dá!';
  card.appendChild(field);
  const scoreEl = card.querySelector('.minigame-score');
  const fill = card.querySelector('.minigame-timer-fill');
  let score = 0;
  let over = false;
  const total = 18000;
  const t0 = performance.now();
  const hearts = ['❤️', '🧡', '💜', '⭐'];
  const spawn = setInterval(() => {
    if (!over) spawnItem(field, rnd(hearts), 'mg-catch', 2400, 88);
  }, 420);
  field.addEventListener('pointerdown', (e) => {
    const it = e.target.closest('.mg-item');
    if (!it || it.classList.contains('caught') || over) return;
    it.classList.add('caught');
    score++;
    scoreEl.textContent = score;
    Sound.play('catch');
  });
  function frame(t) {
    const left = Math.max(0, total - (t - t0));
    fill.style.width = (left / total * 100) + '%';
    if (left <= 0) {
      finish();
      return;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  function finish() {
    over = true;
    clearInterval(spawn);
    field.querySelectorAll('.mg-item').forEach((el) => el.remove());
    const fame = score * 15;
    const hype = Math.min(12, Math.floor(score / 2));
    gainStats(fame, hype);
    Sound.play('up');
    showMiniResult(
      card,
      '🧡',
      `Chytil jsi <b>${score}</b> lajk: <b>+${fame}</b> sledujících, <b>+${hype} hype</b>.`,
      done
    );
  }
}

const KOMP = [
  {
    user: 'zuzka.vlog',
    text: 'Tento obsah je 🔥 — sdílim ho celé třídě!',
    opts: [
      { t: '❤️❤️ vy jste nejlepší', s: 1 },
      { t: 'Díky za sdílení 🙏', s: 1 },
      { t: 'Komentáře nečtu', s: 0 }
    ]
  },
  {
    user: 'tom_takes',
    text: 'Kdy bude další video? Čekám celý týden 😍',
    opts: [
      { t: 'Zítra! Držte se 👀', s: 1 },
      { t: 'Když algoritmus řekne 🤷', s: 1 },
      { t: 'Kup merch a dozvíš se', s: -1 }
    ]
  },
  {
    user: 'xX_dark_Xx',
    text: 'Změnil ses. Už nejsi, kdo jsi byl 💩',
    opts: [
      { t: 'Každý roste. I kritici 😌', s: 1 },
      { t: 'Smazat komentář', s: 0 },
      { t: 'Aspoň já mám fany, ty ne', s: -1 }
    ]
  },
  {
    user: 'misi_official',
    text: 'Celá moje třída tě sleduje 😱',
    opts: [
      { t: 'Pozvi je, natočím třídní video 🏫', s: 1 },
      { t: 'To je nejlepší kompliment 🥹', s: 1 },
      { t: 'Řekni jim, ať nejdřív udělají úkoly', s: 0 }
    ]
  }
];

function miniKomentare(card, done) {
  const field = document.createElement('div');
  field.className = 'minigame-comment';
  card.querySelector('.minigame-timer').classList.add('hidden');
  card.appendChild(field);
  const scoreEl = card.querySelector('.minigame-score');
  let i = 0;
  let fame = 0;
  let hype = 0;
  let good = 0;
  let settled = false;
  let raf = null;

  function showOne() {
    if (i >= KOMP.length) {
      finish();
      return;
    }
    const k = KOMP[i];
    settled = false;
    raf = null;
    field.innerHTML = '';
    const bubble = document.createElement('div');
    bubble.className = 'mc-bubble';
    const user = document.createElement('div');
    user.className = 'mc-user';
    user.textContent = '@' + k.user;
    const txt = document.createElement('div');
    txt.textContent = k.text;
    bubble.append(user, txt);
    field.appendChild(bubble);

    const track = document.createElement('div');
    track.className = 'mc-timer-track';
    const tf = document.createElement('div');
    tf.className = 'mc-timer-fill';
    track.appendChild(tf);
    field.appendChild(track);

    const optsBox = document.createElement('div');
    optsBox.className = 'mc-opts';
    k.opts.forEach((o) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'mc-opt';
      b.textContent = o.t;
      b.addEventListener('click', () => grade(o.s));
      optsBox.appendChild(b);
    });
    field.appendChild(optsBox);

    const t0 = performance.now();
    const per = 5000;
    function frame(t) {
      const left = Math.max(0, per - (t - t0));
      tf.style.width = (left / per * 100) + '%';
      if (left <= 0) {
        grade(0);
        return;
      }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
  }

  function grade(s) {
    if (settled) return;
    settled = true;
    if (raf) cancelAnimationFrame(raf);
    if (s === 1) {
      fame += 60;
      hype += 5;
      good++;
      Sound.play('up');
    } else if (s === 0) {
      fame += 20;
      Sound.play('click');
    } else {
      fame -= 40;
      hype -= 3;
      Sound.play('bad');
    }
    scoreEl.textContent = good;
    i++;
    setTimeout(showOne, 420);
  }

  function finish() {
    gainStats(fame, hype);
    Sound.play(fame >= 0 ? 'up' : 'bad');
    showMiniResult(
      card,
      '⚡',
      `Dobré odpovědi: <b>${good} / ${KOMP.length}</b> → <b>${fame >= 0 ? '+' : ''}${fame}</b> sledujících, <b>${hype >= 0 ? '+' : ''}${hype} hype</b>.`,
      done
    );
  }

  showOne();
}

function miniBoti(card, done) {
  const field = document.createElement('div');
  field.className = 'minigame-field';
  card.appendChild(field);
  const scoreEl = card.querySelector('.minigame-score');
  const fill = card.querySelector('.minigame-timer-fill');
  let real = 0;
  let botTapped = 0;
  let over = false;
  const total = 15000;
  const t0 = performance.now();
  const spawn = setInterval(() => {
    if (over) return;
    const isBot = Math.random() < 0.38;
    const el = spawnItem(field, isBot ? '🤖' : '👤', 'mg-fall', 2200, -12);
    el.dataset.bot = isBot ? '1' : '0';
  }, 560);
  field.addEventListener('pointerdown', (e) => {
    const it = e.target.closest('.mg-item');
    if (!it || it.dataset.done || over) return;
    it.dataset.done = '1';
    it.classList.add('caught');
    if (it.dataset.bot === '0') {
      real++;
      Sound.play('catch');
    } else {
      botTapped++;
      Sound.play('bad');
    }
    scoreEl.textContent = real;
  });
  function frame(t) {
    const left = Math.max(0, total - (t - t0));
    fill.style.width = (left / total * 100) + '%';
    if (left <= 0) {
      finish();
      return;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  function finish() {
    over = true;
    clearInterval(spawn);
    field.querySelectorAll('.mg-item').forEach((el) => el.remove());
    const fame = real * 40 - botTapped * 50;
    const hype = Math.min(10, Math.floor(real / 3));
    gainStats(fame, hype);
    Sound.play(fame >= 0 ? 'up' : 'bad');
    showMiniResult(
      card,
      '🤖',
      `Skuteční fany: <b>${real}</b> (+${real * 40}), chytení boti: <b>${botTapped}</b> (−${botTapped * 50}). Celkem <b>${fame >= 0 ? '+' : ''}${fame}</b> sledujících, <b>+${hype} hype</b>.`,
      done
    );
  }
}

function gainStats(fame, hype) {
  const old = S.fame;
  S.fame = Math.max(0, S.fame + fame);
  S.hype = clamp(S.hype + (hype || 0), 0, 100);
  animateFame($('fame-count'), old, S.fame, fame);
  updateHypeUI();
  if (fame >= 200) burst(80, 12, ['❤️', '⭐'], 8);
}

/* ---------------- dny a shrnutí ---------------- */

function showDayIntro(i) {
  S.dayIdx = i;
  S.slotIdx = 0;
  S.pending = [];
  S.dayFameStart = S.fame;
  S.dayRisky = 0;
  S.newUnlocks = [];

  const day = D.dny[i];
  $('day-kicker').textContent = 'DEN ' + day.den;
  $('day-title').textContent = day.nazev;
  $('day-uvod').textContent = day.uvod;
  const nSits = day.slots.filter((s) => s.typ === 'situace').length;
  const mini = day.slots.find((s) => s.typ === 'minihra');
  const nEv = day.slots.filter((s) => s.typ === 'udalost').length;
  let plan = nSits + ' situací';
  if (mini) plan += ' · minihra: ' + MINI_NAMES[mini.id];
  if (nEv) plan += ' · + náhodné události';
  $('day-plan').textContent = plan;

  updateHypeUI();
  updateUnlocksUI();
  $('fame-count').textContent = S.fame.toLocaleString('cs-CZ');
  showScreen('day');
  Sound.play('day');

  if (i > 0) {
    if (S.fame >= 3000) setTimeout(() => notify('🏷️', 'Značka chce s tebou obchodovat…'), 900);
    else if (S.fame >= 1500) setTimeout(() => notify('📬', 'Hromada nových DM tě čeká'), 900);
    else if (S.fame >= 500) setTimeout(() => notify('📈', 'Tvoje posty jdou skvěle'), 900);
  }
}

function startDay() {
  showScreen('game');
  updateProgress();
  nextSlot();
}

function showSummary() {
  const day = D.dny[S.dayIdx];
  $('summary-kicker').textContent = 'KONEC DNE ' + day.den;
  $('summary-title').textContent = day.nazev;

  const df = S.fame - S.dayFameStart;
  const stats = $('summary-stats');
  stats.innerHTML = '';
  const rows = [
    ['Sledující za den', df, df >= 0 ? 'up' : 'down'],
    ['Aktuální hype', S.hype, ''],
    ['Riskantní volby za den', S.dayRisky, '']
  ];
  rows.forEach(([l, v, cls]) => {
    const r = document.createElement('div');
    r.className = 'summary-row';
    r.innerHTML = '<span></span><b></b>';
    r.querySelector('span').textContent = l;
    const b = r.querySelector('b');
    b.textContent = typeof v === 'number' && cls ? (v > 0 ? '+' : '') + v : v;
    b.className = cls;
    stats.appendChild(r);
  });

  const unl = $('summary-unlock');
  if (S.newUnlocks.length) {
    unl.textContent = '🔓 ' + S.newUnlocks.join('  ·  ');
    unl.classList.remove('hidden');
  } else {
    unl.classList.add('hidden');
  }

  const isLast = S.dayIdx + 1 >= D.dny.length;
  $('summary-teaser').textContent = isLast
    ? 'Hra končí. Čas zjistit, co o tobě internet posbíral…'
    : 'Zítra: ' + D.dny[S.dayIdx + 1].nazev + '.';
  $('btn-next-day').textContent = isLast ? 'Zobrazit vyhodnocení 📊' : 'Další den ▶';

  showScreen('summary');
  Sound.play('day');
}

/* ---------------- finále ---------------- */

function pickEnding() {
  if (S.doxxed) return 'doxx';
  const fp = S.footprint;
  const f = S.fame;
  if (fp < 40 && f >= 6000) return 'legenda';
  if (fp < 40 && f >= 2500) return 'bezpecna';
  if (fp >= 70) return 'hacker';
  if (f < 1200) return 'nikdo';
  if (fp >= 40) return 'cena';
  return 'jinak';
}

function finale() {
  const endId = pickEnding();
  const z = D.zaveri.find((x) => x.id === endId) || D.zaveri[D.zaveri.length - 1];

  $('finale-head').classList.toggle('danger', endId === 'doxx');
  $('finale-emoji').textContent = z.emoji;
  $('finale-title').textContent = z.titul;
  $('finale-text').textContent = z.text;

  const pct = S.maxFpSum > 0 ? Math.min(100, Math.round((S.footprint / S.maxFpSum) * 100)) : 0;
  const level = pct < 25 ? 'low' : pct < 50 ? 'mid' : 'high';
  const fill = $('risk-fill');
  fill.className = `risk-fill ${level}`;
  fill.style.width = '0%';
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      fill.style.width = pct + '%';
    })
  );
  const pctEl = $('risk-pct');
  pctEl.textContent = pct + ' %';
  pctEl.className = `risk-pct ${level}`;

  animateFame($('fame-final'), 0, S.fame, S.fame - D.meta.startFame);

  const ms = $('mini-stats');
  ms.innerHTML = '';
  [
    [S.results.situations, 'situací'],
    [S.results.risky, 'riskantních'],
    [S.results.panics, 'panic'],
    [S.leaks.length, 'úniků']
  ].forEach(([v, l]) => {
    const d = document.createElement('div');
    d.className = 'mini-stat';
    d.innerHTML = '<div class="v"></div><div class="l"></div>';
    d.querySelector('.v').textContent = v;
    d.querySelector('.l').textContent = l;
    ms.appendChild(d);
  });

  const list = $('leak-list');
  list.innerHTML = '';
  if (!S.leaks.length) {
    const li = document.createElement('li');
    li.className = 'leak-empty';
    li.textContent = '📭 Složka je prázdná. Internet o tobě neví naprosto nic. 🎉';
    list.appendChild(li);
  } else {
    for (let den = 1; den <= D.dny.length; den++) {
      const items = S.leaks.filter((l) => l.den === den);
      if (!items.length) continue;
      const hd = document.createElement('li');
      hd.className = 'folder-day';
      hd.textContent = 'DEN ' + den;
      list.appendChild(hd);
      items.forEach((leak) => {
        const li = document.createElement('li');
        li.className = 'leak-item';
        li.innerHTML = '<span class="leak-icon">📄</span><div><div class="leak-text"></div><div class="leak-src"></div></div>';
        li.querySelector('.leak-text').textContent = leak.text;
        li.querySelector('.leak-src').textContent = 'situace: ' + leak.scene;
        list.appendChild(li);
      });
    }
  }

  showScreen('finale');
  const scroller = document.querySelector('.finale-scroll');
  if (scroller) scroller.scrollTop = 0;

  setTimeout(() => {
    if (endId === 'doxx') Sound.play('doxx');
    else if (endId === 'legenda' || endId === 'bezpecna') Sound.play('win');
    else Sound.play('lose');
  }, 600);
}

/* ---------------- spouštění ---------------- */

function startGame() {
  const nick = normalizeNick($('nickname-input').value);
  (async () => {
    if (!D) {
      try {
        D = validateData(await loadScenarios());
      } catch (err) {
        showError(err);
        return;
      }
    }
    S = freshState(nick);
    $('nickname').textContent = nick;
    const hash = [...nick].reduce((s, ch) => s + ch.codePointAt(0), 0);
    $('avatar').textContent = AVATARS[hash % AVATARS.length];
    $('fame-count').textContent = D.meta.startFame.toLocaleString('cs-CZ');
    Sound.startAmbient();
    showDayIntro(0);
  })();
}

function restart() {
  S = null;
  $('nickname-input').value = '';
  showScreen('start');
}

function showError(err) {
  $('error-detail').textContent = err && err.message ? err.message : String(err);
  showScreen('error');
}

function init() {
  $('btn-mute').addEventListener('click', () => {
    const m = Sound.toggle();
    $('btn-mute').textContent = m ? '🔇' : '🔊';
    if (!m) Sound.startAmbient();
  });
  $('btn-start').addEventListener('click', startGame);
  $('nickname-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') startGame();
  });
  $('btn-day-start').addEventListener('click', startDay);
  $('btn-next-day').addEventListener('click', () => {
    if (S.dayIdx + 1 < D.dny.length) showDayIntro(S.dayIdx + 1);
    else finale();
  });
  $('btn-restart').addEventListener('click', restart);
  $('btn-retry').addEventListener('click', startGame);
}

document.addEventListener('DOMContentLoaded', init);
