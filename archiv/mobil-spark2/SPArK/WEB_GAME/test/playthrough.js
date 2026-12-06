'use strict';

/* ============================================================
   Headless smoke test — projde celou hru (start → 4 dny →
   finále) na falešném DOM. Chytá runtime chyby engine.
   Spuštění:  node test/playthrough.js
   ============================================================ */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

/* ---------------- falešný DOM ---------------- */

const allEls = [];
const idRegistry = {};

function matchSel(el, sel) {
  if (sel.startsWith('#')) return el._id === sel.slice(1);
  if (sel.startsWith('.')) return el._cls.has(sel.slice(1));
  return el.tag === sel;
}

function registerId(id, el) {
  el._id = id;
  idRegistry[id] = el;
}

class FakeEl {
  constructor(tag) {
    this.tag = tag;
    this.children = [];
    this.parent = null;
    this.style = { setProperty() {} };
    this.dataset = {};
    this._cls = new Set();
    this._text = '';
    this._html = '';
    this.listeners = {};
    this.offsetWidth = 100;
    this.scrollTop = 0;
    this.value = '';
    this.title = '';
  }
  get classList() {
    const s = this._cls;
    return {
      add: (...c) => c.forEach((x) => x && s.add(x)),
      remove: (...c) => c.forEach((x) => s.delete(x)),
      toggle: (c, f) => {
        const on = f === undefined ? !s.has(c) : !!f;
        if (on) s.add(c);
        else s.delete(c);
      },
      contains: (c) => s.has(c)
    };
  }
  set className(v) {
    this._cls = new Set(String(v).split(/\s+/).filter(Boolean));
  }
  get className() {
    return [...this._cls].join(' ');
  }
  set textContent(v) {
    this._text = String(v);
    this.children = [];
  }
  get textContent() {
    return this._text;
  }
  set innerHTML(v) {
    this._html = String(v);
    this.children = [];
    const re = /<([a-z0-9]+)([^>]*)>([^<]*)<\/\1>|<([a-z0-9]+)([^>]*)>/gi;
    let m;
    while ((m = re.exec(v))) {
      const tag = m[1] || m[4];
      const attrs = m[2] || m[5] || '';
      const child = new FakeEl(tag);
      const cm = attrs.match(/class="([^"]*)"/);
      if (cm) cm[1].split(/\s+/).forEach((c) => c && child.classList.add(c));
      const im = attrs.match(/id="([^"]*)"/);
      if (im) registerId(im[1], child);
      this.appendChild(child);
    }
  }
  get innerHTML() {
    return this._html;
  }
  appendChild(c) {
    c.parent = this;
    this.children.push(c);
    return c;
  }
  append(...cs) {
    cs.forEach((c) => this.appendChild(c));
  }
  remove() {
    if (this.parent) this.parent.children = this.parent.children.filter((c) => c !== this);
  }
  walk(fn) {
    fn(this);
    this.children.forEach((c) => c.walk(fn));
  }
  querySelector(sel) {
    let out = null;
    this.walk((el) => {
      if (!out && el !== this && matchSel(el, sel)) out = el;
    });
    return out;
  }
  querySelectorAll(sel) {
    const out = [];
    this.walk((el) => {
      if (el !== this && matchSel(el, sel)) out.push(el);
    });
    return out;
  }
  addEventListener(t, fn) {
    (this.listeners[t] = this.listeners[t] || []).push(fn);
  }
  click() {
    (this.listeners.click || []).forEach((f) => f({ target: this }));
  }
  closest(sel) {
    let el = this;
    while (el) {
      if (matchSel(el, sel)) return el;
      el = el.parent;
    }
    return null;
  }
}

/* statické prvky z index.html (s jejich počátečními třídami) */
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
for (const m of html.matchAll(/<([a-z0-9]+)\s+[^>]*?id="([\w-]+)"[^>]*>/gi)) {
  const el = new FakeEl(m[1]);
  registerId(m[2], el);
  const cls = m[0].match(/class="([^"]*)"/);
  if (cls) el.className = cls[1];
  allEls.push(el);
}
const finaleScroll = new FakeEl('div');
finaleScroll.classList.add('finale-scroll');
allEls.push(finaleScroll);

const document = {
  getElementById: (id) => idRegistry[id] || null,
  createElement: (tag) => {
    const el = new FakeEl(tag);
    allEls.push(el);
    return el;
  },
  querySelector: (sel) => {
    let out = null;
    allEls.forEach((el) => {
      if (!out && matchSel(el, sel)) out = el;
    });
    return out;
  },
  listeners: {},
  addEventListener(t, fn) {
    (this.listeners[t] = this.listeners[t] || []).push(fn);
  },
  head: new FakeEl('head')
};

/* script tag = načtení příslušného souboru (simulace file://) */
document.head.appendChild = function (el) {
  if (el.tag === 'script' && el.src) {
    const code = fs.readFileSync(path.join(ROOT, el.src), 'utf8');
    (0, eval)(code);
    if (el.onload) el.onload();
  }
  return FakeEl.prototype.appendChild.call(this, el);
};

/* virtuální čas + rAF */
let vt = 0;
const frames = new Map();
let frameId = 0;
global.requestAnimationFrame = (cb) => {
  const id = ++frameId;
  frames.set(id, cb);
  return id;
};
global.cancelAnimationFrame = (id) => frames.delete(id);
global.performance = { now: () => vt };

function pump(maxMs) {
  const end = vt + maxMs;
  let guard = 0;
  while (vt < end && guard++ < 20000) {
    vt += 33;
    const due = [...frames.entries()];
    frames.clear();
    for (const [, cb] of due) cb(vt);
  }
}

global.window = globalThis;
global.location = { protocol: 'file:' };
global.document = document;
global.fetch = () => {
  throw new Error('fetch by mel v file:// režimu');
};

/* načtení audio.js + app.js do společného (globálního) scope,
   stejně jako klasické skripty v prohlížeči */
const code =
  fs.readFileSync(path.join(ROOT, 'audio.js'), 'utf8') +
  '\n' +
  fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
(0, eval)(code);

/* init */
document.listeners.DOMContentLoaded.forEach((f) => f());

/* ---------------- ovladač playthroughu ---------------- */

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const visible = (el) => el && !el._cls.has('hidden');

function clickEl(el) {
  if (!el) throw new Error('click: prvek nenalezen');
  el.click();
}

function readFinale() {
  return {
    title: idRegistry['finale-title'].textContent,
    risk: idRegistry['risk-pct'].textContent,
    fame: idRegistry['fame-final'].textContent,
    leaks: idRegistry['leak-list'].querySelectorAll('.leak-item').length
  };
}

async function playthrough(name, choiceIdx, forcePanic) {
  vt = 0;
  idRegistry['nickname-input'].value = 'test_' + name;
  clickEl(idRegistry['btn-start']);
  await sleep(300); // asynchronní načtení dat

  for (let iter = 0; iter < 900; iter++) {
    await sleep(40);
    pump(300);

    if (visible(idRegistry['screen-error'])) {
      throw new Error(`[${name}] chybová obrazovka: ${idRegistry['error-detail'].textContent}`);
    }
    if (visible(idRegistry['screen-finale'])) {
      return readFinale();
    }
    if (visible(idRegistry['screen-day'])) {
      clickEl(idRegistry['btn-day-start']);
      continue;
    }
    if (visible(idRegistry['screen-summary'])) {
      clickEl(idRegistry['btn-next-day']);
      continue;
    }
    if (!visible(idRegistry['screen-game'])) continue;

    const area = idRegistry['slot-area'];

    // tlačítko Pokračovat (feedback / výsledek minihry)
    let cont = null;
    area.walk((el) => {
      if (!cont && el.tag === 'button' && el._cls.has('btn-primary') && el._text === 'Pokračovat') {
        cont = el;
      }
    });
    if (cont) {
      clickEl(cont);
      continue;
    }

    // volby situace
    const choices = area.querySelectorAll('.choice');
    if (choices.length) {
      // najít nezamčený box
      let box = null;
      area.walk((el) => {
        if (!box && el._cls.has('choices') && !el._cls.has('locked')) box = el;
      });
      if (box) {
        if (forcePanic) {
          const tw = null;
          pump(15000); // nechat vypršet časomíru → panic
        }
        const inBox = box.querySelectorAll('.choice');
        const pick = inBox[Math.min(choiceIdx, inBox.length - 1)];
        clickEl(pick);
        continue;
      }
    }

    // jinak běží minihra — jen čekat
  }
  throw new Error(`[${name}] playthrough nedorazil do finále (příliš mnoho iterací)`);
}

/* ---------------- spuštění 4 variant ---------------- */

(async () => {
  const runs = [
    ['max_risk', 0, false],
    ['stred', 1, false],
    ['bezpecny', 3, false],
    ['panic', 2, true]
  ];
  let failed = 0;
  for (const [name, idx, panic] of runs) {
    try {
      const r = await playthrough(name, idx, panic);
      console.log(`OK  ${name.padEnd(10)} → ${r.title}  | riziko ${r.risk} | sláva ${r.fame} | úniků: ${r.leaks}`);
    } catch (e) {
      failed++;
      console.error(`FAIL ${name.padEnd(10)} → ${e.message}`);
    }
  }
  process.exit(failed ? 1 : 0);
})();
