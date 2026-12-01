import type { Port } from "@/lib/ports/schema";

export const harvestwhispererHm64Decomp: Port = {
  schema: "port",
  id: "harvestwhisperer-hm64-decomp",
  title: "Harvest Moon 64",
  game: "Harvest Moon 64",
  developers: ["harvestwhisperer"],
  publisher: "Nintendo",
  originalYear: 1999,
  portType: "decompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.1.0", date: "2026-05-26" },
  sources: ["https://github.com/harvestwhisperer/hm64-decomp"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Nintendo 64"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/harvestwhisperer/hm64-decomp/releases/download/sprite-editor-v0.1.0/sprite-editor-windows-x64.zip",
      size: "6.9 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Harvest%20Moon%2064%20(USA).png",
      alt: "Harvest Moon 64 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/6/6a/Harvest_Moon_64_Coverart.png",
    alt: "Harvest Moon 64 (box art)",
    credit: "Wikipedia",
  },
  summary: "Harvest Moon 64, released in Japan as Bokujō Monogatari 2 (牧場物語2), is a 1999 farm simulation video game developed by Victor Interactive Software for the Nintendo 64 console. It was published by Victor Interactive in Japan and by Natsume Inc. in North America. It is the third game in the Story of Seasons series.",
  summaryEs: "Harvest Moon 64 es un videojuego de simulación publicado por Winning Entertainment Group en 1999.",
  notes: "Harvest Moon 64: decompilation by harvestwhisperer for Windows. Bring your own copy of the game.",
  notesEs: "Harvest Moon 64: decompilación de harvestwhisperer para Windows. Aporta tu propia copia del juego.",
};
