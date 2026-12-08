import type { Port } from "@/lib/ports/schema";

export const theFinalFantasyLegendSawgod: Port = {
  schema: "port",
  id: "the-final-fantasy-legend-sawgod",
  title: "The Final Fantasy Legend (SawGod)",
  game: "The Final Fantasy Legend",
  developers: ["projectsawgod"],
  publisher: "Square",
  originalYear: 1989,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.1.4", date: "2026-11-27" },
  sources: ["https://github.com/projectsawgod/sawgod"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Other"],
  summary:
    "The Final Fantasy Legend is a 1989 role-playing video game published by Square for Other.",
  summaryEs: "The Final Fantasy Legend es un videojuego de rol de 1989 publicado por Square para Other.",
  notes: "Fan-made recompilation of The Final Fantasy Legend. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de The Final Fantasy Legend. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/the-final-fantasy-legend.svg",
    alt: "The Final Fantasy Legend (generated cover)",
    credit: "OpenPortsGames",
  },
};
