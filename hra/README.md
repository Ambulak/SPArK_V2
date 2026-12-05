# Sparky — Vlogger Go Life (základ, Den 1)

Hratelný základ rozhodovací hry podle `plan/hra-zaklad-den1.md`.

## Spuštění
Dvojklik na `index.html` — čistý HTML/CSS/JS, bez buildu, závislostí,
sítě i serveru (funguje z `file://`).

## Struktura
```
index.html          # SVG místnost + postava inline, UI kostry
css/style.css       # paleta, místnost, postava, UI, keyframes
js/engine.js        # stavový automat + rendering + animace
js/data/den1.js     # window.DENY[1] — scény a volby Dnu 1
```

Nový den = nový soubor `js/data/denN.js` rozšiřující `window.DENY`
+a jeden řádek v `index.html`. Engine se nemění.

## Assety
Místnost i postava jsou ručně kreslené inline SVG (žádné externí assety).
Případná výměna za vlastní/VAI assety: struktura `assets/` (ui packy např.
Kenney UI Pack — CC0, https://kenney.nl/assets/ui-pack, https://kenney.nl/assets/emotes-pack).