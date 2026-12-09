import type { Port } from "@/lib/ports/schema";

export const ducktalesDucktalesRecompiled: Port = {
  schema: "port",
  id: "ducktales-ducktales-recompiled",
  title: "DuckTales (DuckTales Recompiled)",
  game: "DuckTales",
  developers: ["formae-group"],
  publisher: "Capcom",
  originalYear: 1989,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.1.0", date: "2026-11-25" },
  sources: ["https://github.com/formae-group/ducktales-recompiled"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Nintendo Entertainment System"],
  summary:
    "DuckTales is a 1989 platformer video game published by Capcom for Nintendo Entertainment System.",
  summaryEs: "DuckTales es un videojuego de plataformas de 1989 publicado por Capcom para Nintendo Entertainment System.",
  notes: "Fan-made recompilation of DuckTales. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de DuckTales. Requiere tu propia copia del juego.",
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_Entertainment_System/master/Named_Boxarts/DuckTales%20(Europe).png",
    alt: "DuckTales (box art)",
    credit: "libretro",
  },
};
