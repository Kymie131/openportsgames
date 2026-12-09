import type { Port } from "@/lib/ports/schema";

export const threadsOfFateRecomp: Port = {
  schema: "port",
  id: "threads-of-fate-recomp",
  title: "Threads of Fate Recompiled",
  game: "Threads of Fate",
  developers: ["alexbeavs"],
  publisher: "Square",
  originalYear: 1999,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.1", date: "2026-09-30" },
  sources: ["https://github.com/alexbeavs-ps1-ports/threads-of-fate-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Threads of Fate is an action role-playing game developed and published by Square for the PlayStation, released for Japan in 1999 and for North America in 2000. The story is split between two protagonists in search of an ancient relic said to grant any wish; the amnesiac Rue who seeks to revive a dead friend, and the banished princess Mint who dreams of conquering the world. Gameplay focuses on action-based combat while exploring dungeon levels featuring minor platforming elements.",
  summaryEs: "Threads of Fate es un videojuego de acción y aventura publicado por Square en 1999.",
  notes:
    "Recompilation of Threads of Fate (PS1, USA SLUS-01019) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Threads of Fate (PS1, USA SLUS-01019) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/threads-of-fate-recomp/releases/download/v0.1.1/threads-of-fate-0.1.1-windows-x64.zip",
      size: "25.0 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/threads-of-fate-recomp/releases/download/v0.1.1/threads-of-fate-0.1.1-linux-x64.zip",
      size: "23.1 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/threads-of-fate-recomp/releases/download/v0.1.1/threads-of-fate-0.1.1-macos-x64.zip",
      size: "22.5 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/threads-of-fate-recomp/releases/download/v0.1.1/threads-of-fate-0.1.1-macos-arm64.zip",
      size: "21.9 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Threads%20of%20Fate%20(USA).png",
    alt: "Threads of Fate (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Threads%20of%20Fate%20(USA).png",
      alt: "Threads of Fate (screenshot)",
      credit: "Libretro",
    },
  ],
};
