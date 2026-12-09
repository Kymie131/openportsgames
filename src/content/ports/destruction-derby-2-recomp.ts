import type { Port } from "@/lib/ports/schema";

export const destructionDerby2Recomp: Port = {
  schema: "port",
  id: "destruction-derby-2-recomp",
  title: "Destruction Derby 2 Recompiled",
  game: "Destruction Derby 2",
  developers: ["alexbeavs"],
  publisher: "Psygnosis",
  originalYear: 1996,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.3.6", date: "2026-09-04" },
  sources: ["https://github.com/alexbeavs-ps1-ports/destruction-derby-2-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Destruction Derby 2 is a 1996 vehicular combat racing video game developed by Reflections Interactive and published by Psygnosis for PlayStation and Microsoft Windows. The sequel to Destruction Derby (1995) and developed by the same team, players race with the goal of earning points by damaging opponent cars. Standard races and matches based in arenas with the goal of remaining the last player driving are also available.",
  summaryEs: "Destruction Derby 2 es un videojuego de carreras de combate vehicular desarrollado por Reflections Interactive y publicado en 1996 por Psygnosis para Microsoft Windows y PlayStation. La versión para Sega Saturn fue cancelada después de que Perfect Entertainment's y THQ dejasen de dar soporte a la consola por su bajo rendimiento comercial.",
  notes:
    "Recompilation of Destruction Derby 2 (PS1, USA SCUS-94350) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Destruction Derby 2 (PS1, USA SCUS-94350) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/destruction-derby-2-recomp/releases/download/v0.3.6/Destruction-Derby-2-Recomp-0.3.6-windows-x64.zip",
      size: "28.8 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/destruction-derby-2-recomp/releases/download/v0.3.6/Destruction-Derby-2-Recomp-0.3.6-linux-x64.zip",
      size: "26.7 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/destruction-derby-2-recomp/releases/download/v0.3.6/Destruction-Derby-2-Recomp-0.3.6-macos-x64.zip",
      size: "24.9 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/destruction-derby-2-recomp/releases/download/v0.3.6/Destruction-Derby-2-Recomp-0.3.6-macos-arm64.zip",
      size: "24.6 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Destruction%20Derby%202%20(Europe).png",
    alt: "Destruction Derby 2 (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Destruction%20Derby%202%20(Europe).png",
      alt: "Destruction Derby 2 (screenshot)",
      credit: "Libretro",
    },
  ],
};
