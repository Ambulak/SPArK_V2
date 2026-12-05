"use strict";

/* ============================================================
   DEBRIEF – rozbor rozhodnutí na konci hry.
   Pro každou volbu hráče vrátí: důsledek + lepší alternativu.
   Kurátorské poznámky (DEBRIK) mají přednost; jinak heuristika
   podle stopu/fanoušků. volba = { text, out, trace, fans }.
   ============================================================ */

/* Kurátorské poznámky – klíč = podřetězec textu volby. */
const DEBRIK = [
  {
    match: `cesty do školy`,
    duvledok: `Cesta prozrazuje, kde bydlíš a kam chodíš — cizí člověk z mapy odhalí celou trasu.`,
    lepe: `Ukaž den bez polohy: detail rukou, předmět, nebo oblohu bez orientace. Cestu nech si jen pro sebe.`
  },
  {
    match: `OOTD`,
    duvledok: `Uniforma a zrcadlo prozradí tvou školu a část města. Stopa není jen o místě, ale i o tom, kým jsi.`,
    lepe: `Postni bezejmenný outfit bez kontextu místa, nebo raději něco, co nikam nevede (jídlo, příroda).`
  },
  {
    match: `dům, škola, den`,
    duvledok: `Reel v jednom videi sloučil dům, cestu i školu — to jsou osobní údaje v jedné stopě. Video letí, data zůstávají.`,
    lepe: `Natáčíš den? Ukáž den bez polohy a rodiny — detaily, ruce, předměty. Domov nech doma.`
  },
  {
    match: `Ano, poď mu`,
    duvledok: `Benův follow je bonus, ale sdílení mezi jeho 400 lidmi zviditelňuje účet rychleji, než sis představoval.`,
    lepe: `Rosti pomalu a bezpečně. Pokud chceš kontrolovat, kdo tě vidí, refusej sdílení za tvůj souhlas.`
  },
  {
    match: `Vyčkat do večera`,
    duvledok: `Večer má největší dosah — ale i největší publikum, které si tvůj obsah zapamatuje a přeposílá.`,
    lepe: `Pro bezpečí postni ráno nebo v klidnou hodinu. Menší dosah = menší stopa v hlavách ostatních.`
  },
  {
    match: `Nenatáčet nic`,
    duvledok: `Nulová stopa, ale i nulová přítomnost. Ticho chrání soukromí, ale nezakládá nic.`,
    lepe: `Místo úplného ticha zkus bezpečný post (snídaně, obloha, text) — stopa zůstane malá a přece něco znamená.`
  },
  {
    match: `Prosit ho, ať lajkne`,
    duvledok: `Prosba o lajk je drobný tlak na kamaráda. Online i offline z toho zůstává napětí.`,
    lepe: `Nech lajky přijít samy. Přítel by měl sledovat z dobrovolnosti, ne z prosby.`
  },
  {
    match: `Obranná odpověď`,
    duvledok: `Obranná reakce na cizí komentář živila konflikt — a internet konflikt pamatuje déle než ty.`,
    lepe: `Ignoruj nebo odpověz v dobrém. Každá reakce je palivo pro algoritmus.`
  }
];

/* Heuristika pro volby bez kurátorské poznámky. */
function debriefHeuristika(volba) {
  const t = (typeof volba.trace === "number") ? volba.trace : 0;
  const f = (typeof volba.fans === "number") ? volba.fans : 0;

  if (t >= 6) {
    return {
      riziko: true,
      duvledok: volba.out || `Tato volba výrazně navyšila tvoji stopu — prozradila místo, rutinu nebo blízké.`,
      lepe: `Zkus ukázat den bez kontextu místa: detail předmětu, ruce, abstraktní snímek. Domov, školu a rodinu nech doma.`
    };
  }
  if (t >= 3) {
    return {
      riziko: false,
      duvledok: volba.out || `Stopa střední — něco z tvého prostředí se prozradilo.`,
      lepe: `Skryj polohu a rodinu z rámu. Zůstaň u obsahu, který nikam nevede — jídlo, příroda, text.`
    };
  }
  if (t >= 1) {
    return {
      riziko: false,
      duvledok: volba.out || `Stopa nízká — bezpečná volba.`,
      lepe: `Drž se tohoto stylu i dál, pokud si chceš uchovat soukromí. Malá stopa = menší důsledek.`
    };
  }
  /* t === 0 */
  if (f <= -2) {
    return {
      riziko: true,
      duvledok: `Volba bez stopy, ale zanechala konflikt či ztrátu. Online slovo zůstává.`,
      lepe: `Vyvaruj se konfliktů — ignoruj nebo odpověz v dobrém. Každá interakce je palivo pro algoritmus, i ta negativní.`
    };
  }
  return {
    riziko: false,
    duvledok: volba.out || `Bez stopy — buď ticho, nebo čistý obsah.`,
    lepe: `V pořádku. Pokud chceš růst, zkus bezpečný post (jídlo, příroda, text) místo úplného ticha.`
  };
}

/* Vstupní bod: najde kurátora, jinak heuristiku. */
function debriefPro(volba) {
  const text = volba.text || "";
  for (let i = 0; i < DEBRIK.length; i++) {
    if (text.indexOf(DEBRIK[i].match) !== -1) {
      return {
        riziko: !!DEBRIK[i].riziko,
        duvledok: DEBRIK[i].duvledok,
        lepe: DEBRIK[i].lepe
      };
    }
  }
  return debriefHeuristika(volba);
}