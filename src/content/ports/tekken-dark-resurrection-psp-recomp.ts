import type { Port } from "@/lib/ports/schema";

export const tekkenDarkResurrectionPspRecomp: Port = {
  schema: "port",
  id: "tekken-dark-resurrection-psp-recomp",
  title: "Tekken: Dark Resurrection (PSP Recomp)",
  game: "Tekken: Dark Resurrection",
  developers: ["gasparegas"],
  publisher: "Bandai Namco Games",
  originalYear: 2006,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "web"],
  status: "beta",
  release: { version: "0.1.0", date: "2026-11-01" },
  sources: ["https://github.com/gasparegas/tkdr-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["PlayStation Portable"],
  summary:
    "Tekken: Dark Resurrection is a 2006 fighting video game published by Bandai Namco Games for PlayStation Portable.",
  summaryEs: "Tekken: Dark Resurrection es un videojuego de lucha de 2006 publicado por Bandai Namco Games para PlayStation Portable.",
  notes: "Fan-made recompilation of Tekken: Dark Resurrection. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Tekken: Dark Resurrection. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/tekken-dark-resurrection.svg",
    alt: "Tekken: Dark Resurrection (generated cover)",
    credit: "OpenPortsGames",
  },
};
