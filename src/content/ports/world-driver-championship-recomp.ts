import type { Port } from "@/lib/ports/schema";

export const worldDriverChampionshipRecomp: Port = {
  schema: "port",
  id: "world-driver-championship-recomp",
  title: "World Driver Championship Recompiled",  game: "World Driver Championship",
  developers: ["alondero"],  publisher: "Midway",  originalYear: 1999,
  portType: "recompilation",  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.2.0", date: "2026-10-29" },
  sources: ["https://github.com/alondero/worlddriverchampionship-recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-24",  originalSystems: ["Nintendo 64"],  summary: "World Driver Championship is a 1999 racing game developed by Boss Game Studios and published by Midway for the Nintendo 64. It offers GT-style racing across international tracks with a career mode.",  summaryEs: "World Driver Championship es un juego de carreras de 1999 desarrollado por Boss Game Studios y publicado por Midway para Nintendo 64. Ofrece carreras estilo GT en circuitos internacionales con modo carrera.",  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alondero/worlddriverchampionship-recomp/releases/download/v0.2.0/worlddriverchampionship-recomp-windows-x64.zip",
      size: "23.7 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/World%20Driver%20Championship%20(USA).png",
      alt: "World Driver Championship gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%2064/Named_Boxarts/World%20Driver%20Championship%20(USA).png",
    alt: "World Driver Championship (box art)",
    credit: "libretro",
  },
  notes: "First playable World Driver Championship (N64) recompilation using N64Recomp, N64ModernRuntime and RT64. Bring your own ROM.",
  notesEs: "Primera recompilación jugable de World Driver Championship (N64) con N64Recomp, N64ModernRuntime y RT64. Aporta tu propia ROM.",
};
