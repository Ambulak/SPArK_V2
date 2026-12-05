# SPArK – webová hra

Interaktivní příběh podle `příběh/shrnuti.md`: 13letý Sparky a sedm dní
na sociální síti Instaspark. Jedno prožití trvá cca 20 minut.

## Jak hrát

Otevřete **`index.html`** v libovolném prohlížeči (stačí dvojklepnutí,
server ani instalace nejsou potřeba).

## Pravidla hry

- 7 dní, každý den **5 rozhodnutí** (3–4 možnosti).
- **FANOUŠCI** – viditelná statistika, zobrazení až na konci každého dne.
- **DIGITÁLNÍ STOPA** – skrytá celou hru; hra ji jen sleduje v pozadí.
  Odhalí se poprvé až ve finální scéně („Stopa").
- Po konci každého dne se podle statistik vybere **verze dalšího dne**
  (v1–v4): práh fanoušků 40 × přírůstek stopy během dne 10.
- Hra končí jedním ze **čtyř epilogů** podle matice 2×2:
  fanoušci (≥/< 40) × kumulativní stopa za týden (≥/< 50):
  ZLATÝ ÚSVIT, ZRCADLO, TICHÝ PROUD, STÁLE TAM.

## Struktura

```
index.html      kostra stránky
style.css       styl (tmavý „phone" UI)
js/engine.js    herní logika – stav, routing, flagy, obrazovky
js/story1.js    Den 1 – „První krok" (společný)
js/story2.js    Den 2 – varianty v1–v4 (Horečka / Rámec / Zrcadlo / Ticho)
js/story3.js    Den 3 – „Sedm minut slávy" (v1–v4)
js/story4.js    Den 4 – „Za kamerou" (v1–v4)
js/story5.js    Den 5 – „Všechno se otáčí" (v1–v4)
js/story6.js    Den 6 – „Denní svítání" (v1–v4)
js/story7.js    Den 7 – „Co z toho zbyde" (v1–v4)
js/zaver.js     finální scéna + odhalení stopy + epilogty
```

Flagy mezi dny: `twDeclined` (den 3 → dny 4–5), `collabAccepted`
(den 4 → den 5, 7), `partnerAccepted` (den 5 → den 6), `mikaStory`
(den 6 → den 7).

## Vývoj a testování

- `test.html` + `test.js` – headless testy: validace schématu všech
  variant (vč. 32 flag-kombinací), routingu, epilogů a simulace
  celých prožití. Spuštění (Edge):

  ```
  msedge --headless --disable-gpu --user-data-dir=<temp> --virtual-time-budget=20000 \
    --dump-dom file:///.../hra/test.html
  ```

  Výsledek je v `<pre id="report">` (řádky PASS/FAIL).
- `syntaxcheck.py` – rychlá kontrola syntaxe JS souboru přes Edge:

  ```
  python syntaxcheck.py js/story2.js
  ```