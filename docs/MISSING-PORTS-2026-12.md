# Missing ports backlog - 2026-12-09

Diferencia entre el catálogo y awesome-decomp-games. **648** proyectos con release no aparecen por repo; tras excluir emuladores, launchers, herramientas y juegos open source que no son ports, quedan **18** entradas pendientes, todas descartables o ya cubiertas por otra ficha.

> Lotes del 2026-12-08 y 2026-12-09: se añadieron **168** fichas con metadatos verificados (año, editorial, género y sistema original). La fuente awesome-decomp-games queda agotada para este catálogo: lo que resta son emuladores, herramientas o variantes del mismo proyecto.

## Por plataforma

| Plataforma | Candidatos |
| --- | ---: |
| PS2 | 3 |
| N64 | 3 |
| DS | 2 |
| NES | 2 |
| Xbox 360 | 1 |
| Mobile | 1 |
| Switch | 1 |
| PS5 | 1 |
| Genesis | 1 |
| GameCube | 1 |
| Arcade | 1 |
| PS1 | 1 |

## Pendientes por categoría

### Emuladores

| Proyecto | Plataforma | Repo |
| --- | --- | --- |
| jgenesis | Genesis | [jsgroth/jgenesis](https://github.com/jsgroth/jgenesis) |
| Lemuroid | Mobile | [Swordfish90/Lemuroid](https://github.com/Swordfish90/Lemuroid) |
| Mesen (MesenCE) | NES | [nesdev-org/MesenCE](https://github.com/nesdev-org/MesenCE) |
| Nestopia | NES | [0ldsk00l/nestopia](https://github.com/0ldsk00l/nestopia) |
| PCSX2 | PS2 | [PCSX2/pcsx2](https://github.com/PCSX2/pcsx2) |
| PCSX2 Reliquary | PS2 | [DiscoStarslayer/pcsx2-reliquary](https://github.com/DiscoStarslayer/pcsx2-reliquary) |
| PCSX2x6 | PS2 | [PS2Homebrew-arcade/pcsx2x6](https://github.com/PS2Homebrew-arcade/pcsx2x6) |
| Dolphin VR Redux | GameCube | [iChris4/dolphinXR](https://github.com/iChris4/dolphinXR) |
| Lichii | Switch | [zortos293/Lichii](https://github.com/zortos293/Lichii) |
| AnyPS5 | PS5 | [boykopovar/AnyPS5](https://github.com/boykopovar/AnyPS5) |

### Herramientas y servicios

| Proyecto | Plataforma | Repo |
| --- | --- | --- |
| Pokémon Fulldex | DS | [mamesj/fulldex](https://github.com/mamesj/fulldex) |
| pmdsky-debug (base de símbolos) | DS | [UsernameFodder/pmdsky-debug](https://github.com/UsernameFodder/pmdsky-debug) |
| PSCoverDL | PS1 | [xlenore/pscoverdl](https://github.com/xlenore/pscoverdl) |
| GoldenEye 007 Recomp Server | N64 | [SunJaycy/GoldenEye-Recomp-Server](https://github.com/SunJaycy/GoldenEye-Recomp-Server) |

### Variantes ya cubiertas

| Proyecto | Motivo |
| --- | --- |
| In the Groove (ITGMania) | Fork de StepMania, no un port del código arcade. |
| 2 Ship 2 Harkinian (Android) | Ya existe `2-ship-2-harkinian-android`. |
| Paper Mario 64 (PaperBoat Android) | Duplicado del PaperBoat Android ya catalogado. |
| Prince of Persia: The Forgotten Sands (ForgottenSands) | Mismo autor y proyecto que las dos fichas ya existentes. |

## Cómo seguir

1. Revisar el repo y el release; descartar emuladores/tools que se hayan colado.
2. Añadir con `node scripts/add-ports.mjs <json>` y completar resumen ES/EN, licencia y sistema original.
3. No usar el título del competidor como verdad: verificar repo, plataforma y estado.
