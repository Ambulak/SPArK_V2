# Vlogger Go Life — demo

Hratelný webový demo začátek hry: úvodní obrazovka se zadáním jména, první
scéna v pokoji, první příspěvek se třemi varianty (bezpečná / osobní /
odhalující), odlišné reakce publika, večerní připomínka zveřejněného a
funkční aplikace **Sparkgram** a **George**.

## Spuštění

Dvojklik na `index.html` — čistý HTML/CSS/JS, bez buildu, závislostí,
sítě i serveru (funguje z `file://`).

Volitelně přes server (např. na mobilu):
```bash
python -m http.server 8000
# pak http://localhost:8000/demo/
```

## Hra

- **Nahoře**: jméno, aktuální úkol/den a počet sledujících (žádné skóre popularity).
- **Panel uprostřed dole**: úkol a tlačítka rozhodnutí; po volbě komentáře,
  změna sledujících a příběhový následek.
- **Dole 6 ikon**: Sparkgram (profil + příspěvky + komentáře), George
  (zůstatek + transakce — peníze jen tady), Hudba / Zprávy / Hry / Nastavení
  jsou zatím placeholdery.
- Osobnější obsah = víc sledujících, ale **digitální stopa**, která se večer
  vrátí v připomínce a zobrazí se v závěru dne.
- **Den 2** přichází po dni 1 automaticky — verzi vybírá routing podle
  digitální stopy (`js/data.js` → `window.ROUTING`, pravidla v
  `příběh/přehled.txt`). Postup se ukládá do prohlížeče (localStorage).

## Struktura

```
index.html      # kostra: pódium, lišta, panel, dok, aplikce, overlay (kontrakt)
css/style.css   # paleta, layout, animace            (tým C)
js/room.js      # SVG místnost + postava             (tým C)
js/data.js      # scény, volby, komentáře, George    (tým B)
js/engine.js    # stavový automat + aplikace         (tým A)
```

Rozdělení úkolů pro tým: viz [UKOLY-TYM.md](UKOLY-TYM.md).