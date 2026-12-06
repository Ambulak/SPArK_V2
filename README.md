> # ⚠️ POZOR: V KÓDU JSOU DEV CHEATY (`devskip`, `?den=`, `?konec`) — PŘED FINÁLNÍ VERZÍ ODSTRANIT!
> Podrobnosti: [DEV-CHEATS-ODSTRANIT.md](DEV-CHEATS-ODSTRANIT.md)

# SPArK

Vzdělávací hra o sociálních sítích a digitální stopě (7 dní, běží v prohlížeči, bez buildu).

## Jak hru spustit
- **Nejrychleji:** dvojklik na `demo/spark.html` (funguje bez serveru).
- **Pro třídu / více zařízení:** dvojklik na `start.bat` (viz `docs/JAK-SPUSTIT.md`).

## Mapa projektu

| Cesta | Co tam je |
|---|---|
| `demo/spark.html` | **Vstupní stránka hry** (pokoj, lišta, panel, telefon v iframe) |
| `demo/js/` | `engine.js` (logika), `data*.js` (scénáře dnů), `room*.js` (SVG pokoj a postava), `report.js` (závěrečný report), `minihry.js`, `zvuk.js` |
| `demo/css/` | `style.css` (základ), `room-art.css` + `room-vylepseni.css` (pokoj), `apps.css`, `opravy.css` |
| `demo/telefon/` | Telefon: `telefon.html`, `app.js`, `scena.js` + `sceny-den2..7.js` (interaktivní scény), `socialni.*` |
| `docs/` | Dokumentace: `JAK-SPUSTIT.md`, `SPRINT.md`, `TEAM_TASKS.md`, `UKOLY-*.md`, `plan/`, `pribeh/` (zdrojové texty příběhu), `qa-screenshoty/` |
| `nastroje/` | Pomocné skripty pro vývoj (např. `qa_pokoj.py` – screenshot pokoje) |
| `archiv/` | Staré prototypy (`hra-prototyp`, `mobil-spark2`) – nepoužívá se, jen pro historii |
| `TEXTY-HRY.txt` | Všechny texty hry na jednom místě |
| `start.bat`, `serve.py`, `mdns.py` | Lokální server (kořen `/` otevře `spark.html`) |
| `DEV-CHEATS-ODSTRANIT.md` | Seznam dev cheatů, které musí před finálem zmizet |

## Pravidla pojmenování
- Vstupní stránky se jmenují podle obsahu (`spark.html`, `telefon.html`), ne `index.html`.
- Skripty jednoho dne: `data-denN.js` (scénář), `sceny-denN.js` (telefonní scény).
- Dokumentace do `docs/`, dočasné výstupy (`_shots/`, `shot-*.png`) jsou v `.gitignore`.
