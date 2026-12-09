import type { Port } from "@/lib/ports/schema";

export const monsterRancher2Recomp: Port = {
  schema: "port",
  id: "monster-rancher-2-recomp",
  title: "Monster Rancher 2 Recompiled",
  game: "Monster Rancher 2",
  developers: ["alexbeavs"],
  publisher: "Tecmo",
  originalYear: 1999,
  portType: "recompilation",
  genre: "simulation",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.3", date: "2026-09-30" },
  sources: ["https://github.com/alexbeavs-ps1-ports/monster-rancher-2-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Monster Rancher 2, known in Japan as Monster Farm 2 , is a life simulation role-playing video game developed and published by Tecmo for the PlayStation. It is the second installment in the Monster Rancher series. It is the first game in the franchise to be released in Europe and PAL region, where it was published in October 2000 under the name Monster Rancher.",
  summaryEs: "Monster Rancher 2 es un videojuego de simulación publicado por Tecmo en 1999.",
  notes:
    "Recompilation of Monster Rancher 2 (PS1, USA SLUS-00917) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Monster Rancher 2 (PS1, USA SLUS-00917) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/monster-rancher-2-recomp/releases/download/v0.1.3/monster-rancher-2-recomp-0.1.3-windows-x64.zip",
      size: "28.5 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/monster-rancher-2-recomp/releases/download/v0.1.3/monster-rancher-2-recomp-0.1.3-linux-x64.zip",
      size: "26.5 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/monster-rancher-2-recomp/releases/download/v0.1.3/monster-rancher-2-recomp-0.1.3-macos-x64.zip",
      size: "24.7 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/monster-rancher-2-recomp/releases/download/v0.1.3/monster-rancher-2-recomp-0.1.3-macos-arm64.zip",
      size: "24.4 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Monster%20Rancher%202%20(USA).png",
    alt: "Monster Rancher 2 (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Monster%20Rancher%202%20(USA).png",
      alt: "Monster Rancher 2 (screenshot)",
      credit: "Libretro",
    },
  ],
};
