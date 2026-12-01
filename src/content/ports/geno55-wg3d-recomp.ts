import type { Port } from "@/lib/ports/schema";

export const geno55Wg3dRecomp: Port = {
  schema: "port",
  id: "geno55-wg3d-recomp",
  title: "Wayne Gretzky's 3D Hockey",
  game: "Wayne Gretzky's 3D Hockey",
  developers: ["geno55"],
  publisher: "Atari Games",
  originalYear: 1996,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.7.0", date: "2026-10-23" },
  sources: ["https://github.com/geno55/wg3d-recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Nintendo 64"],
  summary: "Wayne Gretzky's 3D Hockey is a 1996 ice hockey video game developed and published by Atari Games for arcades. A port for the Nintendo 64 was released a month after the arcade version, making it the first-ever four-player game for the Nintendo 64. The game was followed by Wayne Gretzky's 3D Hockey '98 in 1997.",
  summaryEs: "Wayne Gretzky's 3D Hockey es un videojuego de acción y aventura publicado por Atari Games en 1996.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/geno55/wg3d-recomp/releases/download/v0.8.1/wg3d-recomp-v0.8.1-windows-x64.zip",
      size: "15.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Wayne%20Gretzky's%203D%20Hockey%20(USA).png",
      alt: "Wayne Gretzky's 3D Hockey gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%2064/Named_Boxarts/Wayne%20Gretzky's%203D%20Hockey%20(USA).png",
    alt: "Wayne Gretzky's 3D Hockey (box art)",
    credit: "libretro",
  },
  notes: "Wayne Gretzky's 3D Hockey: static recompilation by geno55 for Windows. Bring your own copy of the game.",
  notesEs: "Wayne Gretzky's 3D Hockey: recompilación estática de geno55 para Windows. Aporta tu propia copia del juego.",
};
