import type { Port } from "@/lib/ports/schema";

export const castlevania64Cv64recomp: Port = {
  schema: "port",
  id: "castlevania-64-cv64recomp",
  title: "Castlevania 64 (CV64Recomp)",
  game: "Castlevania 64",
  developers: ["RevoSucks"],
  publisher: "Konami",
  originalYear: 1999,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.5.0", date: "2026-10-06" },
  sources: ["https://github.com/RevoSucks/CV64Recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Nintendo 64"],
  summary:
    "Castlevania 64 is a 1999 action-adventure video game published by Konami for Nintendo 64.",
  summaryEs: "Castlevania 64 es un videojuego de acción y aventura de 1999 publicado por Konami para Nintendo 64.",
  notes: "Fan-made recompilation of Castlevania 64. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Castlevania 64. Requiere tu propia copia del juego.",
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/0/0b/Castlevania_%28Nintendo_64%29.jpg",
    alt: "Castlevania 64 (box art)",
    credit: "Wikipedia",
  },
};
