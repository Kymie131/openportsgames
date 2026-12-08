import type { Port } from "@/lib/ports/schema";

export const disneySAladdinSnesAladdinsvhc: Port = {
  schema: "port",
  id: "disney-s-aladdin-snes-aladdinsvhc",
  title: "Disney's Aladdin (SNES) (aladdinsvhc)",
  game: "Disney's Aladdin (SNES)",
  developers: ["jeff-strutb"],
  publisher: "Capcom",
  originalYear: 1993,
  portType: "decompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.04", date: "2026-12-01" },
  sources: ["https://github.com/jeff-strutb/aladdinsvhc"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Super Nintendo"],
  summary:
    "Disney's Aladdin (SNES) is a 1993 platformer video game published by Capcom for Super Nintendo.",
  summaryEs: "Disney's Aladdin (SNES) es un videojuego de plataformas de 1993 publicado por Capcom para Super Nintendo.",
  notes: "Fan-made decompilation of Disney's Aladdin (SNES). Requires your own copy of the game.",
  notesEs: "Proyecto amateur: descompilación de Disney's Aladdin (SNES). Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/disney-s-aladdin-snes.svg",
    alt: "Disney's Aladdin (SNES) (generated cover)",
    credit: "OpenPortsGames",
  },
};
