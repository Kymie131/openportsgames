import type { Port } from "@/lib/ports/schema";

export const skuzaOssDownhillRevived: Port = {
  schema: "port",
  id: "skuza-oss-downhill-revived",
  title: "Downhill Domination",
  game: "Downhill Domination",
  developers: ["skuza-oss"],
  publisher: "Incog Inc.",
  originalYear: 2003,
  portType: "decompilation",
  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.2.8", date: "2026-10-22" },
  sources: ["https://github.com/skuza-oss/downhill-revived"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation 2"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/skuza-oss/downhill-revived/releases/download/v0.7.16/DownhillRevived-0.7.16-win-setup.exe",
      size: "17.8 MB",
    },
  ],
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
  notes: "Downhill Domination: decompilation by skuza-oss for Windows. Bring your own copy of the game.",
  notesEs: "Downhill Domination: decompilación de skuza-oss para Windows. Aporta tu propia copia del juego.",
};
