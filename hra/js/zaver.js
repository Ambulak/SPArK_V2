"use strict";

/* ============================================================
   ZÁVĚR – finální scéna „Stopa” (společná pro všechna prožití)
   + odhalení skryté statistiky + čtyři epilogty (2×2 matice:
   FANOUŠCI ≥/< 40 × KUMULATIVNÍ STOPA ≥/< 50).
   ============================================================ */

const ZAVER = {

  scena:
    "21:47. Vlastní pokoj. Sparky sedí na posteli s telefonem v dlaních " +
    "a dívá se na vlastní profil. Sedm dní od prvního účtu. " +
    "Rozhodne se, že si timeline ještě jednou projde – od konce až na začátek.",

  timelineText:
    "Začne scrollovat. Timeline se pod prsty rozvíjí: snídaně, outfit, " +
    "cesta do školy, obědačka, Ben, maminka, @mika.v… všechno. " +
    "Scrolluje nahoru, výš, až na úplný začátek – a najde svůj první post. " +
    "7:15. První ráno. Prázdná obrazovka.",

  zprava1:
    "Tvoje cesta není hotová… Všechno, co jsi postnul, zůstává. " +
    "Tohle je tvoje digitální stopa – sedm dní, každý post, " +
    "každé rozhodnutí. Nikdy se nezmizí.",

  zprava2:
    "Každý krok. Každá chyba. Každé „ne”. Každé „ano”.",

  otazka:
    "A Sparky položí otázku, která mu celý večer hoří v hrudi: " +
    "Co z toho zbyde?",

  odpoved:
    "Tohle už musíš rozhodnout sám.",

  odhaleniText:
    "Poprvé – a naposledy – tohle číslo uvidí. Ne jen fanoušky. " +
    "Stopu. Všechno, co za sedm dní vypustil do světa, v jedné odrážce. " +
    "Instaspark to nechtěl skrývat. Chtěl mu to jen ukázat.",

  /* Epilogty se vybírají matici 2×2:
     fanoušků ≥ 40 a stopa < 50  → ZLATÝ ÚSVIT
     fanoušků ≥ 40 a stopa ≥ 50  → ZRCADLO
     fanoušků < 40 a stopa < 50  → TICHÝ PROUD
     fanoušků < 40 a stopa ≥ 50  → STÁLE TAM               */
  epilogy: {
    "ZLATÝ ÚSVIT":
      "Je slavný. A přitom čistý – lidé neznají jeho dům, ani školu, " +
      "ani rodinu. Dívá se na svá čísla a na tu malou stopu " +
      "a usměje se: „Tohle jsem byl já. A tohle jsem si nechal.”",

    "ZRCADLO":
      "Je slavný a stopa je obrovská – ví o něm víc, než sám chtěl. " +
      "Zavře oči: „Tohle všechno jsem o sobě věděl celý čas. " +
      "Jen jsem to nikomu nechtěl ukázat.”",

    "TICHÝ PROUD":
      "Není slavný. Stopa je malá – pár story, pár snímků, " +
      "pár snídaní. Nechá telefon ležet a ví, že to stačí: " +
      "„Tohle stačí.”",

    "STÁLE TAM":
      "Není slavný. Ale stopa je velká – dům, škola, obědačka, " +
      "Ben, maminka. Dívá se na ni dlouho a pak odloží telefon: " +
      "„Stále tam. I když mě nikdo nesleduje.”"
  },

  konecText:
    "Tvoje stopa zůstává. Tvoje cesta pokračuje."
};