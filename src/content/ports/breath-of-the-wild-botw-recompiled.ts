import type { Port } from "@/lib/ports/schema";

export const breathOfTheWildBotwRecompiled: Port = {
  schema: "port",
  id: "breath-of-the-wild-botw-recompiled",
  title: "Breath of the Wild (BOTW Recompiled)",
  game: "The Legend of Zelda: Breath of the Wild",
  developers: ["ryderclanky"],
  publisher: "Nintendo",
  originalYear: 2017,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.1.2", date: "2026-10-31" },
  sources: ["https://github.com/ryderclanky/BotW-Native"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Wii U"],
  summary:
    "The Legend of Zelda: Breath of the Wild is a 2017 action-adventure video game published by Nintendo for Wii U.",
  summaryEs: "The Legend of Zelda: Breath of the Wild es un videojuego de acción y aventura de 2017 publicado por Nintendo para Wii U.",
  notes: "Fan-made recompilation of The Legend of Zelda: Breath of the Wild. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de The Legend of Zelda: Breath of the Wild. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/the-legend-of-zelda-breath-of-the-wild.svg",
    alt: "The Legend of Zelda: Breath of the Wild (generated cover)",
    credit: "OpenPortsGames",
  },
};
