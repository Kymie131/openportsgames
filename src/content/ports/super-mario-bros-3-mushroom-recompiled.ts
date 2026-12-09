import type { Port } from "@/lib/ports/schema";

export const superMarioBros3MushroomRecompiled: Port = {
  schema: "port",
  id: "super-mario-bros-3-mushroom-recompiled",
  title: "Super Mario Bros. 3 (Mushroom Recompiled)",
  game: "Super Mario Bros. 3",
  developers: ["gorigamia"],
  publisher: "Nintendo",
  originalYear: 1988,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.6.0", date: "2026-11-19" },
  sources: ["https://github.com/gorigamia/mushroomrecompiled"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Nintendo Entertainment System"],
  summary:
    "Super Mario Bros. 3 is a 1988 platformer video game published by Nintendo for Nintendo Entertainment System.",
  summaryEs: "Super Mario Bros. 3 es un videojuego de plataformas de 1988 publicado por Nintendo para Nintendo Entertainment System.",
  notes: "Fan-made recompilation of Super Mario Bros. 3. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Super Mario Bros. 3. Requiere tu propia copia del juego.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/a/a5/Super_Mario_Bros._3_coverart.png",
    alt: "Super Mario Bros. 3 (box art)",
    credit: "Wikipedia",
  },
};
