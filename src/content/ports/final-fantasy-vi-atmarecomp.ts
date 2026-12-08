import type { Port } from "@/lib/ports/schema";

export const finalFantasyViAtmarecomp: Port = {
  schema: "port",
  id: "final-fantasy-vi-atmarecomp",
  title: "Final Fantasy VI (AtmaRecomp)",
  game: "Final Fantasy VI",
  developers: ["GeigeeTech"],
  publisher: "Square",
  originalYear: 1994,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.1.4", date: "2026-12-06" },
  sources: ["https://github.com/GeigeeTech/AtmaRecomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Super Nintendo"],
  summary:
    "Final Fantasy VI is a 1994 role-playing video game published by Square for Super Nintendo.",
  summaryEs: "Final Fantasy VI es un videojuego de rol de 1994 publicado por Square para Super Nintendo.",
  notes: "Fan-made recompilation of Final Fantasy VI. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Final Fantasy VI. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/final-fantasy-vi.svg",
    alt: "Final Fantasy VI (generated cover)",
    credit: "OpenPortsGames",
  },
};
