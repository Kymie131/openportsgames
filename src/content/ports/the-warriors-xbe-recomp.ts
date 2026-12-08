import type { Port } from "@/lib/ports/schema";

export const theWarriorsXbeRecomp: Port = {
  schema: "port",
  id: "the-warriors-xbe-recomp",
  title: "The Warriors (XBE Recomp)",
  game: "The Warriors",
  developers: ["Antriksh1984"],
  publisher: "Rockstar Games",
  originalYear: 2005,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: "0.2.0-alpha", date: "2026-10-24" },
  sources: ["https://github.com/Antriksh1984/TheWarriors-XBERecomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Xbox"],
  summary:
    "The Warriors is a 2005 action-adventure video game published by Rockstar Games for Xbox.",
  summaryEs: "The Warriors es un videojuego de acción y aventura de 2005 publicado por Rockstar Games para Xbox.",
  notes: "Fan-made recompilation of The Warriors. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de The Warriors. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/the-warriors.svg",
    alt: "The Warriors (generated cover)",
    credit: "OpenPortsGames",
  },
};
