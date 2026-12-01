import type { Port } from "@/lib/ports/schema";

export const battleTanxRecomp: Port = {
  schema: "port",
  id: "battle-tanx-recomp",
  title: "BattleTanx (PC)",
  game: "BattleTanx",
  developers: ["wootbeer"],
  publisher: "3DO",
  originalYear: 1998,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: "0.1.3", date: "2026-11-10" },
  sources: ["https://github.com/wootbeer/btrecomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  related: ["battletanx","battletanx-global-assault-recomp"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/wootbeer/btrecomp/releases/download/0.1.3/BattleTanxRecompiled-0.1.3-windows.zip",
      size: "15.3 MB",
    },
  ],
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
  notes: "Native PC port of BattleTanx (Nintendo 64, 1998) built by statically recompiling the N64 game with N64Recomp and N64ModernRuntime. You need your own copy of the game. Latest release: 0.1.1.",
  notesEs: "Port nativo a PC de BattleTanx (Nintendo 64, 1998) mediante recompilación estática del juego de N64 con N64Recomp y N64ModernRuntime. Necesitas tu propia copia del juego. Última release: 0.1.1.",
};
