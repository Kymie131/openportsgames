import type { Port } from "@/lib/ports/schema";

export const nbaHangtimeRecomp: Port = {
  schema: "port",
  id: "nba-hangtime-recomp",
  title: "NBA Hangtime Recompiled",  game: "NBA Hangtime",
  developers: ["8bitninja64"],  publisher: "Midway",  originalYear: 1997,
  portType: "recompilation",  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.1.1", date: "2026-10-20" },
  sources: ["https://github.com/8bitninja64/HangtimeRecomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-25",  originalSystems: ["Nintendo 64"],  summary: "NBA Hangtime is a 1996 arcade basketball game developed and published by Midway, later ported to the Nintendo 64. It is a two-on-two run-and-gun game with created players, dunks and secret characters.",  summaryEs: "NBA Hangtime es un juego de baloncesto arcade de 1996 desarrollado y publicado por Midway, portado después a Nintendo 64. Es un juego dos contra dos de ritmo rápido con jugadores creados, mates y personajes secretos.",  downloads: [
    {
      label: "Windows",
      url: "https://github.com/8bitninja64/HangtimeRecomp/releases/download/v0.1.1/HangtimeRecomp-win64-0.1.1.zip",
      size: "89.4 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/NBA%20Hangtime%20(USA).png",
      alt: "NBA Hangtime gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%2064/Named_Boxarts/NBA%20Hangtime%20(USA).png",
    alt: "NBA Hangtime (box art)",
    credit: "libretro",
  },
  notes: "NBA Hangtime Recompiled: native recompilation of NBA Hangtime for windows. Bring your own copy of the game.",
  notesEs: "NBA Hangtime Recompiled: recompilación nativo de NBA Hangtime para windows. Aporta tu propia copia del juego.",
};
