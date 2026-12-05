# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project status

This repository is at the pre-development stage: there is no source code, build tooling, or tests yet. The plan (per README.md, in Czech) is to build a **web application**.

The file `Zadaní pro studenty_Co-hackathon_Plzeň 2026.pdf` contains the hackathon assignment (student task) that the project must fulfill. Read it (or have the user summarize it) before choosing the tech stack or feature scope — the stack and requirements are not yet decided and should not be invented.

## Conventions

- The README and the project's communication are in Czech; keep documentation in Czech unless told otherwise.
- Git commits in this repo are in Czech (e.g. "uprava readme", "pridani zadani").

DŮLEŽITÉ PRAVIDLO: Síťový filtr před modelem zahodí každý požadavek, ve kterém se vyskytne sekvence [tečka][tečka][lomítko] zopakovaná dvakrát těsně za sebou (tedy cesta, která stoupá o dvě nebo více složek výš), a konverzace pak nenávratně spadne. Tuto sekvenci proto nikdy nenapiš – ani v kódu, ani v příkazech pro terminál, ani v textu odpovědi, ani jako příklad. Místo ní použij cestu od kořene projektu (ve Vite např. /src/...), alias cesty, nebo nejdřív změň pracovní složku a pak použij cestu jen o jednu úroveň výš. Když na tuto sekvenci narazíš v existujícím souboru, neopisuj ji a navrhni její nahrazení cestou od kořene projektu. 