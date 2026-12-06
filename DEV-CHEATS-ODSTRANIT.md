# !!! DEV CHEATY — PŘED FINÁLNÍ VERZÍ ODSTRANIT !!!

V kódu jsou vývojářské zkratky, které **nesmí být ve finální verzi** (hráč/lektor/student je nesmí mít k dispozici).

| Co | Kde | Jak to vypadá |
|----|-----|---------------|
| Panel `devskip` (přeskakování dnů, scén, skok na závěr) | `demo/js/engine.js`, blok „DEV CHEAT — ODSTRANIT“ s `const KOD = "devskip"` a `window.HRA.dev` | napsat na klávesnici `devskip` |
| Zkratka `?den=2` … `?den=7` | `demo/js/engine.js`, blok „zkratka pro testování“ | `index.html?den=3` začne novou hru v daném dni |
| Zkratka `?konec` | `demo/js/engine.js`, blok „index.html?konec“ | `index.html?konec` skočí na konec hry s ukázkovou stopou |

Jak odstranit: smazat všechny tři bloky označené `!!!!!!!! DEV CHEAT — ODSTRANIT PŘED FINÁLNÍ VERZÍ` v `demo/js/engine.js`
(hledej text `DEV CHEAT`), případně smazat i `window.HRA.dev`. Potom tento soubor smazat a odebrat upozornění z `README.md`.

Kontrola před předáním: `grep -rn "DEV CHEAT\|devskip" demo/` nesmí nic najít.
