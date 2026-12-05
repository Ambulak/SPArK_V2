# SPArK · Go Viral — den 1 (pohyb v telefonu)

Hratelný první den: hráč se **pohybuje uvnitř telefonu** a notifikace ho vedou
momenty dne. Každý moment je rozhodnutí ze
[`WEB_GAME/scenare/pribeh.json`](WEB_GAME/scenare/pribeh.json) (den 1, Go Viral 2).

## Spuštění

Dvojklik na `PHONE_DEMO/index.html`. Offline, bez CDN, žádné oprávnění k webcame.

## Mechanika

- **Cíl dne: +100 nových sledujících** (viditelný widget na ploše).
- Den jde dopředu **notifikacemi** (jízdní pruh nahoře) — hráč si mezitím může
  volně prohlížet aplikace.
- **Fotoaparát = simulované scény.** Co vyfotíš, to jde na internet:
  - m1 ložnice ráno — první příspěvek (rutina / kočka / koupelna / text)
  - m2 ložnice — profilová fotka (zrcadlo / mazlík / obličej / screenshot)
  - m4 kavárna — story s kafe (tag lokace / bez tagu / zblázit okno / smazat)
  - m5 kavárna — Ben na lavičce (tag / zeptat se v chatu / oříznout / nic)
- **Instaspark** — feed s tvými posty, lajky, story; m3 první komentář
  (4 způsoby odpovědi), m6 follow-back (doporučení + podivná inzerce).
- **Zprávy** — Ben (normální kámoš) + FanClub_Official (m7: scam DM s odkazem,
  falešný formulář s tvými daty).
- **Konec dne** — bilance sledujících/hype, splněný či nesplněný cíl a
  👁️ počet věcí, si které internet o tobě **skrytě zapsal** (stopa se
  během hry neukazuje, jen se počítá).

## Struktura

- `app.js` — vše v datech: `DAY1.momenty` (7 momentů s volbami, staty,
  stopami, feedbackem), `SCENY` (objekty ve scénách), `FOTKY` (vzhled fotek).
  Engine: notifikace → moment → volba → `finishMoment` (staty + vizuál + další).
- `index.html` — obrazovky telefonu, `style.css` — vzhled včetně fotek a scén.

## Rozšíření

- Nový den = nový objekt `DAYn` se stejnou strukturou (momenty + scény)
  a volba dne na úvodní obrazovce.
- Nový moment = položka v `DAY1.momenty` (`typ`: `kamera` / `komentar` /
  `followback` / `dm`), volby s `fame`, `hype`, `stopa`, `feedback`.
- Nová scéna = položka v `SCENY` (dekorace + objekty s x/y).
- Nová fotka = položka v `FOTKY` (+ CSS třída pozadí).

## Test

`node test/smoke.js` — dva headless playthroughy na falešném DOM s virtuálním
časem: „dobrá“ strategie (cíl splněn) a „špatná“ strategie s proklikáním
scam formuláře (cíl nesplněn).
