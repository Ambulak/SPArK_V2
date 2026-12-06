'use strict';

/* ============================================================
   Headless smoke test — projde celý DEN 1 (7 momentů, „dobrá“
   strategie) na falešném DOM s virtuálním časem.
   Spuštění:  node test/smoke.js
   ============================================================ */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

/* ================= falešný DOM ================= */

const allEls = [];
const idRegistry = {};

function matchSel(el, sel) {
  // podporuje: #id | .cls | tag | .cls[attr] | .cls[attr="v"]
  const m = sel.match(/^([\w.#-]*)(.*)$/);
  const base = m[1], attrPart = m[2];
  if (base.startsWith('#')) {
    if (el._id !== base.slice(1)) return false;
  } else if (base.startsWith('.')) {
    const classes = base.slice(1).split('.');
    if (!classes.every((c) => el._cls.has(c))) return false;
  } else if (base) {
    if (el.tag !== base) return false;
  }
  const attrs = attrPart.match(/\[[\w-]+(?:=["'][^"']*["'])?\]/g) || [];
  for (const a of attrs) {
    const mm = a.match(/\[([\w-]+)(?:=["']([^"']*)["'])?\]/);
    const name = mm[1].replace(/^data-/, '');
    if (!(name in el.dataset)) return false;
    if (mm[2] !== undefined && String(el.dataset[name]) !== mm[2]) return false;
  }
  return true;
}

function matchDesc(el, parts) {
  let i = parts.length - 1;
  if (!matchSel(el, parts[i])) return false;
  i--;
  let anc = el.parent;
  while (i >= 0 && anc) {
    if (matchSel(anc, parts[i])) i--;
    anc = anc.parent;
  }
  return i < 0;
}

function findEl(sel) {
  const parts = sel.trim().split(/\s+/);
  for (const el of allEls) {
    if (parts.length === 1 ? matchSel(el, parts[0]) : matchDesc(el, parts)) return el;
  }
  return null;
}
function findAll(sel) {
  const parts = sel.trim().split(/\s+/);
  return allEls.filter((el) => (parts.length === 1 ? matchSel(el, parts[0]) : matchDesc(el, parts)));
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
    this.style = {};
    this.dataset = {};
    this._cls = new Set();
    this._text = '';
    this._html = '';
    this.listeners = {};
    this.offsetWidth = 100;
    this.scrollTop = 0;
    this.scrollHeight = 0;
    this.title = '';
    this.value = '';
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
      contains: (c) => s.has(c),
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
  get firstElementChild() {
    return this.children[0] || null;
  }
  set innerHTML(v) {
    // rekurzivně odhaz celou starou větev z globálního seznamu (jinak zůstanou "osiví" elementi)
    const drop = (n) => {
      n.children.forEach(drop);
      const i = allEls.indexOf(n);
      if (i >= 0) allEls.splice(i, 1);
      if (n._id) delete idRegistry[n._id];
    };
    this.children.forEach(drop);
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
      for (const d of attrs.matchAll(/data-([\w-]+)="([^"]*)"/g)) {
        child.dataset[d[1]] = d[2];
      }
      allEls.push(child);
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
  remove() {
    if (this.parent) this.parent.children = this.parent.children.filter((c) => c !== this);
  }
  walk(fn) {
    fn(this);
    this.children.forEach((c) => c.walk(fn));
  }
  querySelectorAll(sel) {
    const parts = sel.trim().split(/\s+/);
    const out = [];
    this.walk((el) => {
      if (el === this) return;
      if (parts.length === 1 ? matchSel(el, parts[0]) : matchDesc(el, parts)) out.push(el);
    });
    return out;
  }
  addEventListener(t, fn) {
    (this.listeners[t] = this.listeners[t] || []).push(fn);
  }
  click() {
    if (this.onclick) return this.onclick({ target: this, preventDefault() {} });
    (this.listeners.click || []).forEach((f) => f({ target: this }));
  }
}

/* statické prvky z index.html */
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
for (const m of html.matchAll(/<([a-z0-9]+)((?:\s+[\w-]+(?:="[^"]*")?)*)\s*\/?>/gi)) {
  const attrStr = m[2] || '';
  if (!/id=|class=|data-/.test(attrStr)) continue;
  const el = new FakeEl(m[1]);
  const idm = attrStr.match(/id="([\w-]+)"/);
  if (idm) registerId(idm[1], el);
  const cls = attrStr.match(/class="([^"]*)"/);
  if (cls) el.className = cls[1];
  for (const d of attrStr.matchAll(/data-([\w-]+)="([^"]*)"/g)) {
    el.dataset[d[1]] = d[2];
  }
  allEls.push(el);
}

const document = {
  getElementById: (id) => idRegistry[id] || null,
  createElement: (tag) => {
    const el = new FakeEl(tag);
    allEls.push(el);
    return el;
  },
  querySelector: (sel) => findEl(sel),
  querySelectorAll: (sel) => findAll(sel),
  listeners: {},
  addEventListener(t, fn) {
    (this.listeners[t] = this.listeners[t] || []).push(fn);
  },
};

/* ================= virtuální čas ================= */

let vt = 0;
const timers = [];
global.setTimeout = (fn, ms) => {
  timers.push({ t: vt + (ms || 0), fn });
  return timers.length;
};
global.clearTimeout = () => {};
global.setInterval = () => 0; // animace lajků se v testu nespouští
global.clearInterval = () => {};

function pump(ms) {
  const end = vt + ms;
  let guard = 0;
  while (guard++ < 10000) {
    timers.sort((a, b) => a.t - b.t);
    const next = timers.find((t) => t.t <= end);
    if (!next) break;
    vt = next.t;
    timers.splice(timers.indexOf(next), 1);
    next.fn();
  }
  vt = end;
}

global.window = globalThis;
global.document = document;
global.location = { reload() {} };

/* načtení app.js + export pro test */
const code =
  fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8') +
  '\n;globalThis.__test = { state, DAY1, SCENY, FOTKY, renderFeed, startDay, beginDay };\n';
(0, eval)(code);
const T = globalThis.__test;

/* ================= pomocné ================= */

function el(id) {
  const e = idRegistry[id];
  if (!e) throw new Error('chybějící prvek: #' + id);
  return e;
}
function appIcon(name) {
  const e = allEls.find((x) => x._cls.has('app') && x.dataset.app === name);
  if (!e) throw new Error('chybějící ikona aplikace: ' + name);
  return e;
}
function sceneObj(id) {
  const e = el('scene').children.find((c) => c._cls.has('scene-obj') && c.dataset.obj === id);
  if (!e) throw new Error('chybějící objekt ve scéně: ' + id);
  return e;
}
function bannerClick() {
  const b = el('notif-banner');
  if (b.classList.contains('hidden')) throw new Error('notifikace neviditelná');
  b.click();
}
function actionBtn(substr) {
  const b = el('photo-actions').children.find((c) => c._text && c._text.includes(substr));
  if (!b) throw new Error('chybějící tlačítko v prohlížeči: ' + substr);
  return b;
}
function choiceBtn(substr, parentSel) {
  let out = null;
  const probe = (n) => {
    if (!out && n.tag === 'button' && n._text && n._text.includes(substr)) out = n;
  };
  if (parentSel) el(parentSel).walk(probe);
  else allEls.forEach(probe);
  if (!out) throw new Error('chybějící volba: ' + substr);
  return out;
}

let failures = 0;
function check(cond, label) {
  if (cond) console.log('  ✓ ' + label);
  else {
    failures++;
    console.error('  ✗ ' + label);
  }
}

/* ================= scénář (dobrá strategie) ================= */

(async () => {
  console.log('1) Odemknutí telefonu');
  el('btn-start').click();
  pump(1000);
  check(!el('screen-home').classList.contains('hidden'), 'hlavní obrazovka se zobrazí');
  check(!el('notif-banner').classList.contains('hidden'), 'přijde první notifikace');

  console.log('2) m1 — První příspěvek (kamera, ložnice)');
  bannerClick();
  check(!el('screen-kamera').classList.contains('hidden'), 'otevře se fotoaparát');
  check(el('scene').children.filter((c) => c._cls.has('scene-obj')).length === 4, 've scéně jsou 4 objekty');
  sceneObj('rutina').click();
  pump(300);
  check(!el('photo-viewer').classList.contains('hidden'), 'otevře se prohlížeč fotky');
  actionBtn('Postnout').click();
  check(T.state.fame === 500, 'první video: 100 + 400 = 500 sledujících');
  check(findAll('.ig-post').length === 1, 'post se objeví v feedu');
  pump(2000);
  check(!el('notif-banner').classList.contains('hidden'), 'přijde notifikace o profilovce');

  console.log('3) m2 — Profilová fotka');
  bannerClick();
  sceneObj('mzlizek').click();
  pump(300);
  actionBtn('profilovku').click();
  check(T.state.fame === 850, 'profilovka s mazlíčkem: +350');
  check(el('ig-avatar').textContent === '🐶', 'profilovka se změnila');
  pump(2000);

  console.log('4) m3 — První fanoušek (komentář)');
  bannerClick();
  check(!el('screen-instaspark').classList.contains('hidden'), 'otevře se Instaspark');
  check(findAll('.ig-comment.new').length === 1, 'nový komentář je zvýrazněný');
  choiceBtn('otázkou zpět', 'ig-panels').click();
  check(T.state.fame === 1050, 'odpověď s otázkou: +200');
  check(findAll('.ig-comment.mine').length === 1, 'odpověď se ukáže pod komentářem');
  pump(2000);

  console.log('5) m4 — Story: kde jsi? (kavárna)');
  bannerClick();
  sceneObj('kava').click();
  pump(300);
  actionBtn('Tagnu').click();
  check(T.state.fame === 1400, 'story s lokací: +350');
  check(T.state.story && T.state.story.loc === true, 'story má location tag');
  check(findAll('.story-ring').length === 1, 'story se objeví ve feedu');
  pump(2000);

  console.log('6) m5 — Tagneš kámoše?');
  bannerClick();
  sceneObj('kamos').click();
  pump(300);
  actionBtn('zeptat').click();
  check(T.state.fame === 1600, 'fotka po domluvě: +200');
  check(T.state.kamosFoto && T.state.kamosFoto.tag === true, 'kámoš je na fotce s tagem');
  check(T.state.benChatExtra.length === 2, 'v chatu s Benem přibyla domluva');
  pump(2000);

  console.log('7) m6 — Follow-back');
  bannerClick();
  choiceBtn('50 lidí najednou', 'ig-panels').click();
  check(T.state.fame === 2100, 'hromadné follow: +500');
  check(el('ig-panels').children.length === 0, 'panel follow-back se schová');
  pump(2000);

  console.log('8) m7 — Odkaz v DM');
  bannerClick();
  check(!el('screen-zpravy').classList.contains('hidden'), 'otevřou se Zprávy');
  check(el('chat-title').textContent === 'FanClub_Official', 'otevřena konverzace s podvodníkem');
  choiceBtn('Varovat', 'chat-actions').click();
  check(T.state.fame === 2400, 'varování ve story: +300');
  check(T.state.story && T.state.story.varovani === true, 'story se změnila na varování');
  pump(2800);

  console.log('9) Konec dne');
  check(!el('screen-zaver').classList.contains('hidden'), 'zobrazí se konec dne');
  check(el('zaver-delta').textContent === '+2300', 'bilance dne: +2300 sledujících');
  check(el('zaver-goal').classList.contains('hit'), 'cíl +100 je splněný');
  check(T.state.stopy.length === 3, 'internet si zapsal 3 věci (rutina, kavárna, followspam)');
  check(el('widget-fill').style.width === '100%', 'widget na ploše ukazuje 100 %');
  check(T.state.galerie.length === 4, 'v galerii jsou 4 fotky');

  /* ================= SCÉNÁŘ 2 — špatná strategie + scam formulář ================= */

  console.log('=== SCÉNÁŘ 2 — špatné volby, scam odkaz, nesplněný cíl ===');
  T.startDay();
  T.beginDay();
  pump(1000);

  bannerClick(); // m1
  sceneObj('text').click();
  pump(300);
  actionBtn('Postnout').click();
  pump(2000);

  bannerClick(); // m2
  sceneObj('oblicej').click();
  pump(300);
  actionBtn('profilovku').click();
  pump(2000);

  bannerClick(); // m3
  choiceBtn('Ignorovat', 'ig-panels').click();
  check(findAll('.ig-comment.mine').length === 0, 'ignor: žádná odpověď se nezobrazí');
  pump(2000);

  bannerClick(); // m4
  sceneObj('kava').click();
  pump(300);
  actionBtn('Smazat').click();
  check(T.state.story === null, 'smazaná story se do feedu nedostane');
  pump(2000);

  bannerClick(); // m5
  sceneObj('kamos').click();
  pump(300);
  actionBtn('Bez tagu').click();
  pump(2000);

  bannerClick(); // m6
  choiceBtn('Koupit 500', 'ig-panels').click();
  pump(2000);

  bannerClick(); // m7 — klik na scam odkaz
  choiceBtn('Kliknu', 'chat-actions').click();
  check(!el('screen-form').classList.contains('hidden'), 'otevře se falešný formulář');
  el('form-jmeno').value = 'Míka Šparková';
  el('form-vek').value = '13';
  el('form-mesto').value = 'Plzeň';
  el('form-submit').click();
  pump(800);
  check(!el('form-result').classList.contains('hidden'), 'vyjde varování, že data odešla');
  check(el('form-result-text').textContent.includes('Plzeň'), 'výsledek zmiňuje vyplněná data');
  pump(2800);

  check(!el('screen-zaver').classList.contains('hidden'), 'konec dne se zobrazí');
  check(el('zaver-delta').textContent === '+20', 'špatný den: jen +20 sledujících');
  check(el('zaver-goal').classList.contains('miss'), 'cíl +100 není splněný');
  check(T.state.stopy.length === 2, 'internet si zapsal 2 věci (koupení, scam)');
  check(T.state.galerie.length === 4, 'v galerii jsou 4 fotky i v tomto scénáři');

  if (failures) {
    console.error('\nSMAK: ' + failures + ' selhání(í).');
    process.exit(1);
  }
  console.log('\nOK: den 1 projde celý bez chyb (obě strategie).');
  process.exit(0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
