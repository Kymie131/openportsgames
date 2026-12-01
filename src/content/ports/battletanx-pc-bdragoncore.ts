import type { Port } from "@/lib/ports/schema";

export const battletanxPcBdragoncore: Port = {
  schema: "port",
  id: "battletanx-pc-bdragoncore",
  title: "BattleTanx (PC, bdragoncore)",
  game: "BattleTanx",
  developers: ["bdragoncore"],
  publisher: "3DO",
  originalYear: 1998,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/bdragoncore/battle-tanx-recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/BattleTanx%20(USA).png",
      alt: "BattleTanx gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/6/67/BattleTanx.jpg",
    alt: "BattleTanx (box art)",
    credit: "Wikipedia",
  },
  summary: "BattleTanx is a 1998 action game released for the Nintendo 64, produced by The 3DO Company. The game was followed by a 1999 sequel, titled BattleTanx: Global Assault.",
  summaryEs: "BattleTanx es un videojuego de acción y aventura publicado por The 3DO Company en 1998.",
  notes: "BattleTanx (3DO, 1998) running on Windows through static recompilation. You need your own copy of the game.",
  notesEs: "BattleTanx (3DO, 1998) en Windows mediante recompilación estática. Necesitas tu propia copia del juego.",
};
