/* ============================================================
   SPArK — data-routing.js
   Trasování sedmi dnů. Načítá se PO data.js a data-den4..7.js.

   Po skončení dne se podle dvou hodnot vybere jedna ze 4 verzí dalšího dne:
     • sledující  (celkem, práh f)
     • stopa dne  (součet stopy voleb TOHOTO dne, práh s; po dni 1 maximum)
   Pořadí v poli: [velká popularita+velká stopa, velká popularita+malá stopa,
                   malá popularita+velká stopa,  malá popularita+malá stopa]
   = verze v1, v2, v3, v4 ze scénáře (příběh/přehled.txt).

   Interní ID dnů: 1 · 2–5 (den 2) · 6–9 (den 3) · 11–14 (den 4) ·
   15–18 (den 5) · 19–22 (den 6) · 23–26 (den 7) · 10 = závěr.
   Všechny hodnoty jsou skryté — hráč nikdy nevidí, podle čeho se den vybral.
   ============================================================ */
(function () {
  const R = window.ROUTING = window.ROUTING || {};

  // prahy podle právě dokončeného dne (1–6); ladí se simulací (viz SPRINT.md)
  R.prahy = {
    1: { f: 30, s: 2 },
    2: { f: 45, s: 2 },
    3: { f: 55, s: 1 },   // dny 2–3 mají málo voleb se stopou → práh 1
    4: { f: 85, s: 2 },
    5: { f: 100, s: 2 },
    6: { f: 115, s: 2 }
  };

  // verze následujícího dne podle dokončeného dne
  R.verze = {
    1: [4, 5, 2, 3],        // den 2: Horečka · Rámec · Zrcadlo · Ticho
    2: [6, 7, 8, 9],        // den 3
    3: [11, 12, 13, 14],    // den 4
    4: [15, 16, 17, 18],    // den 5
    5: [19, 20, 21, 22],    // den 6
    6: [23, 24, 25, 26]     // den 7
  };

  function stopaDne(stav, denZobr) {
    return denZobr === 1
      ? stav.stopa - stav.stopaZacatekDne
      : window.POMOCNA.denniStopa(stav);
  }

  R.vyberVerzi = function (stav, denZobr) {
    const p = R.prahy[denZobr];
    const velkaStopa = stopaDne(stav, denZobr) >= p.s;
    const velci = stav.sledujici >= p.f;
    const v = R.verze[denZobr];
    if (velci) return velkaStopa ? v[0] : v[1];
    return velkaStopa ? v[2] : v[3];
  };

  const poDni = {};
  function zaregistruj(ids, denZobr) {
    for (const id of ids) poDni[id] = (stav) => R.vyberVerzi(stav, denZobr);
  }
  poDni[1] = (stav) => R.vyberVerzi(stav, 1);
  zaregistruj([2, 3, 4, 5], 2);
  zaregistruj([6, 7, 8, 9], 3);
  zaregistruj([11, 12, 13, 14], 4);
  zaregistruj([15, 16, 17, 18], 5);
  zaregistruj([19, 20, 21, 22], 6);
  for (const id of [23, 24, 25, 26]) poDni[id] = () => 10;   // den 7 → závěr
  R.poDni = poDni;
})();
