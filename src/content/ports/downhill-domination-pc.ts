import type { Port } from "@/lib/ports/schema";

export const downhillDominationPc: Port = {
  schema: "port",
  id: "downhill-domination-pc",
  title: "Downhill Domination (PC)",
  game: "Downhill Domination",
  developers: ["Pedroj-64"],
  publisher: "Incog Inc.",
  originalYear: 2003,
  portType: "recompilation",
  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/Pedroj-64/DownHill-Port-PC"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 2"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/Downhill%20Domination%20(USA).png",
      alt: "Downhill Domination gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/2/25/Downhill_Domination_Coverart.png",
    alt: "Downhill Domination (box art)",
    credit: "Wikipedia",
  },
  summary: "Downhill Domination is a racing video game developed by Incog Inc. Entertainment and published by Sony Computer Entertainment for the PlayStation 2. It was released in North America in 2003 and in Europe by Codemasters in 2004.",
  summaryEs: "Downhill Domination es un videojuego de carreras desarrollado por Incog Inc. Entertainment y publicado por Sony Computer Entertainment para PlayStation 2. Fue lanzado en Norteamérica en 2003 y en Europa por Codemasters en 2004.",
  notes: "Downhill Domination (Incog Inc., 2003) running on Windows through static recompilation. You need your own copy of the game.",
  notesEs: "Downhill Domination (Incog Inc., 2003) en Windows mediante recompilación estática. Necesitas tu propia copia del juego.",
};
