import type { Port } from "@/lib/ports/schema";

export const f1ChampionshipEditionRecomp: Port = {
  schema: "port",
  id: "f1-championship-edition-recomp",
  title: "Formula One Championship Edition Recomp",
  game: "Formula One Championship Edition",
  developers: ["mauricristiano95-hub"],
  publisher: "Sony Computer Entertainment",
  originalYear: 2006,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.6.1", date: "2026-11-29" },
  sources: ["https://github.com/mauricristiano95-hub/F1_CE_PS3"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["PlayStation 3"],
  summary:
    "Formula One Championship Edition is a 2006 racing game developed by SCE Studio Liverpool and published by Sony Computer Entertainment for PlayStation 3. It simulates the 2006 Formula One season.",
  summaryEs:
    "Formula One Championship Edition es un juego de carreras de 2006 desarrollado por SCE Studio Liverpool y publicado por Sony Computer Entertainment para PlayStation 3. Simula la temporada 2006 de Fórmula 1.",
  notes:
    "Static recompilation of the PS3 game for modern Windows systems. Requires your own copy of the game.",
  notesEs:
    "Recompilación estática del juego de PS3 para sistemas Windows modernos. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/formula-one-championship-edition.svg",
    alt: "Formula One Championship Edition (generated cover)",
    credit: "OpenPortsGames",
  },
};
