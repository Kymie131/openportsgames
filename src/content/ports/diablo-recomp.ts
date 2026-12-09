import type { Port } from "@/lib/ports/schema";

export const diabloRecomp: Port = {
  schema: "port",
  id: "diablo-recomp",
  title: "Diablo Recompiled",
  game: "Diablo",
  developers: ["alexbeavs"],
  publisher: "Blizzard Entertainment",
  originalYear: 1998,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.4", date: "2026-10-02" },
  sources: ["https://github.com/alexbeavs-ps1-ports/diablo-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Diablo is an action role-playing dungeon crawler video game series originally developed by Blizzard North and continued by Blizzard Entertainment after the original North studio shut down in 2005. The franchise is made up of the four main games: Diablo, Diablo II, Diablo III, and Diablo IV.",
  summaryEs: "Diablo es una serie de videojuegos pertenecientes al género de acción, de Hack and Slash, y de Videojuegos de mazmorras desarrollada por Blizzard North y continuada por Blizzard Entertainment después del cierre del estudio del norte en 2005. La serie se compone de cinco videojuegos principales: Diablo I, Diablo II, Diablo III, Diablo Immortal y Diablo IV.",
  notes:
    "Recompilation of Diablo (PS1, USA SLUS-00619) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Diablo (PS1, USA SLUS-00619) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/diablo-recomp/releases/download/v0.1.4/diablo-recomp-0.1.4-windows-x64.zip",
      size: "28.5 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/diablo-recomp/releases/download/v0.1.4/diablo-recomp-0.1.4-linux-x64.zip",
      size: "26.5 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/diablo-recomp/releases/download/v0.1.4/diablo-recomp-0.1.4-macos-x64.zip",
      size: "24.7 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/diablo-recomp/releases/download/v0.1.4/diablo-recomp-0.1.4-macos-arm64.zip",
      size: "24.4 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Diablo%20(Europe)%20(En,Fr,De,Sv).png",
    alt: "Diablo (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Diablo%20(Europe)%20(En,Fr,De,Sv).png",
      alt: "Diablo (screenshot)",
      credit: "Libretro",
    },
  ],
};
