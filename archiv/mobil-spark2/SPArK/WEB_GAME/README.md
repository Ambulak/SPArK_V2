# GO VIRAL 2 — webová hra o slávě a digitální stopě

Interaktivní webová hra (čistý HTML + CSS + JS, **bez CDN a bez internetu**)
na motivy *Blogger Life: Go Viral*. Hráč za 4 dny (~20 minut) sbírá sledující
a virální hype, zatímco každá impulzivní volba mu **tajně** zvedá digitální
stopu. Stopa se odhalí až na konci — spolu se 7 možnými konci.

## Spuštění

- **Dvojklikem** — otevři `index.html` přímo v prohlížeči. V režimu
  `file://` hra načte příběh ze souboru `scenare/pribeh.js` (klasické
  skripty fungují i bez serveru; `fetch` by byl z `file://` zablokovaný).
- **Přes lokální server** (volitelné) — Live Server ve VS Code, nebo v
  terminálu ve složce `WEB_GAME`:

  ```
  python -m http.server 8000
  ```

  a otevři `http://localhost:8000`. V tomto režimu se načítá
  `scenare/pribeh.json` přes `fetch()` (nebo soubory uvedené v
  `scenare/index.json`).

> ⚠️ `scenare/pribeh.js` je **zrcadlo** `scenare/pribeh.json` (stejné data).
> Při úpravách měň JSON a zrcadlo zregeneruj, např.:
>
> ```python
> import json, io
> d = json.load(io.open('scenare/pribeh.json', encoding='utf-8'))
> with io.open('scenare/pribeh.js', 'w', encoding='utf-8', newline='\n') as f:
>     f.write('window.SPARK_SCENARE_PRIBEH = ')
>     json.dump(d, f, ensure_ascii=False, indent=2)
>     f.write(';\n')
> ```

## Soubory

| Soubor | Popis |
|---|---|
| `index.html` | obrazovky: úvod, úvod dne, hra, konec dne, finále, chyba |
| `style.css` | tmavé „sociální sítě“ UI ve stylu smartphonu |
| `app.js` | herní engine: dny, slots, hype, časomíry, minihry, callbacky, konce |
| `audio.js` | syntetizované zvuky + ambient (Web Audio API, žádné soubory) |
| `scenare/pribeh.json` | celý příběh v jednom souboru |
| `scenare/pribeh.js` | zrcadlo pro režim dvojklik |
| `test/playthrough.js` | headless test: `node test/playthrough.js` (projde 4 varianty celé hry na falešném DOM) |

## Herní systém

- **Sláva (sledující)** — viditelná, roste s odměnami; dosah se násobí hupem.
- **Virální hype** (0–100) — hlavní zdroj. Roste s odvážnými volbami a
  minihrami, po každé situaci klesne o 8. Tři pásma: < 30 → dosah ×0.6,
  30–69 → ×1, ≥ 70 → ×1.5 („VIRÁLNÍ“).
- **Digitální stopa** — skrytá. Každá riskantní volba přidá body i textový
  „důkaz“ do závěrečné složky. Překročí **100**, dojde k doxxnutí (koncová
  událost + konec „Doxxnutý“).
- **Časomíry** — vybrané situace jsou bleskové (8–12 s); vypršení času
  spustí panic výsledek.
- **Minihry** — Den 1 *Chyť lajky*, Den 2 *Bleskové komentáře*,
  Den 3 *Fany vs. boti*.
- **Návraty důsledků** — callbacky reagují na konkrétní úniky
  (např. únik adresy → mysteriózní balíček v Den 3).
- **Odemčení** — 500 Stories, 1500 Live (+10 % hype), 3000 Collab, 5000 Shop.
- **Konce** (podle stopy × slávy): Doxxnutý, Virální legenda, Bezpečná
  hvězda, Snadný cíl pro hackery, Nikdo z pozadí, Sláva s ceníčkem,
  Jiný účet na síti.

## Formát dat (`scenare/pribeh.json`)

```jsonc
{
  "meta": { "startFame": 100, "startHype": 25, "kritickaStopa": 100 },
  "dny": [
    {
      "den": 1,
      "nazev": "První sledující",
      "uvod": "…",
      "slots": [
        { "typ": "situace", "id": "d1s1" },
        { "typ": "minihra", "id": "laiky" },   // laiky | komentare | boti
        { "typ": "udalost" }                    // náhodná událost ze „udalosti“
      ]
    }
  ],
  "situace": {
    "d1s1": {
      "id": "d1s1",
      "title": "…",
      "description": "…",
      "emoji": "🍳",
      "timed": false,            // true + timeLimit + panic = blesková volba
      "timeLimit": 8,
      "panic": { "text": "…", "fameDelta": 0, "hypeDelta": 0,
                "footprintDelta": 0, "leakId": null, "leakLog": null,
                "feedback": "…" },
      "choices": [
        { "text": "…", "fameDelta": 400, "hypeDelta": 20,
          "footprintDelta": 15, "leakId": "rutina",
          "leakLog": "… (nenulové jen pokud footprintDelta > 0)",
          "feedback": "…" }
      ]
    }
  },
  "udalosti": [ { "id": "ev_x", "dny": [2,3,4], "minFame": 500,
                  "title": "…", "description": "…", "emoji": "📈",
                  "choices": [ "stejné pole jako výše" ] } ],
  "callbacky": [ { "id": "cb_x", "den": 2, "poSlotu": 1,
                   "needLeak": ["rutina"],
                   "title": "…", "description": "…", "emoji": "👀",
                   "choices": [ "…" ] } ],
  "zaveri": [ { "id": "doxx", "emoji": "🚨", "titul": "…", "text": "…" } ]
}
```

`leakId` slouží k propojení: callbacky se spouští, když hráč na sebe
nakopl únik s daným `leakId`. Rozšíření příběhu = nová situace v mapě
`situace` + její slot v dni; více souborů lze spojit přes
`scenare/index.json` (`{ "files": ["a.json", "b.json"] }`).
