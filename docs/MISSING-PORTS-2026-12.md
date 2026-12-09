# Missing ports backlog - 2026-12-09

Estado de las dos fuentes principales que faltan por cubrir.

## awesome-decomp-games

Diferencia entre el catálogo y awesome-decomp-games. **648** proyectos con release no aparecen por repo; tras excluir emuladores, launchers, herramientas y juegos open source que no son ports, quedan **18** entradas pendientes, todas descartables o ya cubiertas por otra ficha.

> Lotes del 2026-12-08 y 2026-12-09: se añadieron **168** fichas con metadatos verificados (año, editorial, género y sistema original). La fuente queda agotada para este catálogo: lo que resta son emuladores, herramientas o variantes del mismo proyecto.

### Pendientes por categoría

| Categoría | Proyectos |
| --- | --- |
| Emuladores | jgenesis, Lemuroid, Mesen, Nestopia, PCSX2 (×3), Dolphin VR Redux, Lichii, AnyPS5 |
| Herramientas y servicios | Pokémon Fulldex, pmdsky-debug, PSCoverDL, GoldenEye Recomp Server |
| Variantes ya cubiertas | ITGMania, 2 Ship 2 Harkinian (Android), PaperBoat Android, Forgotten Sands (mismo autor) |

## RecompBox

Catálogo de [unbrokensoftware/recompbox-catalog](https://github.com/unbrokensoftware/recompbox-catalog): **2.812** ports con repo, plataforma y releases.

| Estado | Entradas |
| --- | ---: |
| Ya estaban en el catálogo (mismo repo) | 1.471 |
| Añadidas el 2026-12-09 | **589** |
| Pendientes: juego sin metadatos en el catálogo | 1.337 |
| Descartadas por plataforma no canónica | ~6 |

Los 1.337 pendientes necesitan año, editorial y género de un juego que aún no existe en el catálogo; se resolverán con Wikipedia en el siguiente lote.

## Cómo seguir

1. Resolver metadatos (año, editorial, género) de los juegos nuevos de RecompBox y añadirlos con `node scripts/add-ports.mjs <json>`.
2. Descartar emuladores/tools y variantes del mismo repo.
3. No usar el título del competidor como verdad: verificar repo, plataforma y estado.
