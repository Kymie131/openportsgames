import type { Port } from "@/lib/ports/schema";

export const tekkenTagTournament2WiiUEditionRecompiled: Port = {
  schema: "port",
  id: "tekken-tag-tournament-2-wii-u-edition-recompiled",
  title: "Tekken Tag Tournament 2 Wii U Edition (Recompiled)",
  game: "Tekken Tag Tournament 2",
  developers: ["Petexy"],
  publisher: "Bandai Namco Games",
  originalYear: 2012,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.9.1", date: "2026-12-03" },
  sources: ["https://github.com/Petexy/Golden-Fist-Launcher"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Wii U"],
  summary:
    "Tekken Tag Tournament 2 is a 2012 fighting video game published by Bandai Namco Games for Wii U.",
  summaryEs: "Tekken Tag Tournament 2 es un videojuego de lucha de 2012 publicado por Bandai Namco Games para Wii U.",
  notes: "Fan-made recompilation of Tekken Tag Tournament 2. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Tekken Tag Tournament 2. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/tekken-tag-tournament-2.svg",
    alt: "Tekken Tag Tournament 2 (generated cover)",
    credit: "OpenPortsGames",
  },
};
