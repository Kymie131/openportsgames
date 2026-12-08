import type { Port } from "@/lib/ports/schema";

export const armoredCoreVOveredv: Port = {
  schema: "port",
  id: "armored-core-v-overedv",
  title: "Armored Core V (OveredV)",
  game: "Armored Core V",
  developers: ["shameless-vibecoder"],
  publisher: "Bandai Namco Games",
  originalYear: 2012,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux"],
  status: "beta",
  release: { version: "0.2.7-beta", date: "2026-12-08" },
  sources: ["https://github.com/shameless-vibecoder/OveredV"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["PlayStation 3"],
  summary:
    "Armored Core V is a 2012 action-adventure video game published by Bandai Namco Games for PlayStation 3.",
  summaryEs: "Armored Core V es un videojuego de acción y aventura de 2012 publicado por Bandai Namco Games para PlayStation 3.",
  notes: "Fan-made recompilation of Armored Core V. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Armored Core V. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/armored-core-v.svg",
    alt: "Armored Core V (generated cover)",
    credit: "OpenPortsGames",
  },
};
