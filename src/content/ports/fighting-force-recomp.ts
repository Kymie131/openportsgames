import type { Port } from "@/lib/ports/schema";

export const fightingForceRecomp: Port = {
  schema: "port",
  id: "fighting-force-recomp",
  title: "Fighting Force Recompiled",
  game: "Fighting Force",
  developers: ["alexbeavs"],
  publisher: "Eidos Interactive",
  originalYear: 1997,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.2", date: "2026-09-04" },
  sources: ["https://github.com/alexbeavs-ps1-ports/fighting-force-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Fighting Force is a beat 'em up video game developed by Core Design and published in 1997 by Eidos Interactive for PlayStation and Windows. A Nintendo 64 version was published by Crave Entertainment in 1999. The Japanese version for the PlayStation was published by Electronic Arts Victor. Announced by Core shortly after the success of Tomb Raider, Fighting Force was highly anticipated and commercially successful but met with mixed reviews. It was followed by Fighting Force 2.",
  summaryEs: "Fighting Force es un videojuego en 3D del género Yo contra el barrio, lanzado en 1997, desarrollado por Core Design y publicado por Eidos. Concebido en la misma línea clásica de los juegos Streets of Rage y Double Dragon pero por diferencias creativas entre Sega y Core Design el juego cambió de nombre y terminó siendo lanzado para la PlayStation, PC y Nintendo 64.",
  notes:
    "Recompilation of Fighting Force (PS1, USA SLUS-00433) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Fighting Force (PS1, USA SLUS-00433) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/fighting-force-recomp/releases/download/v0.1.2/fighting-force-recomp-0.1.2-windows-x64.zip",
      size: "28.5 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/fighting-force-recomp/releases/download/v0.1.2/fighting-force-recomp-0.1.2-linux-x64.zip",
      size: "26.5 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/fighting-force-recomp/releases/download/v0.1.2/fighting-force-recomp-0.1.2-macos-x64.zip",
      size: "24.7 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/fighting-force-recomp/releases/download/v0.1.2/fighting-force-recomp-0.1.2-macos-arm64.zip",
      size: "24.4 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Fighting%20Force%20(Europe)%20(En,Fr,De).png",
    alt: "Fighting Force (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Fighting%20Force%20(Europe)%20(En,Fr,De).png",
      alt: "Fighting Force (screenshot)",
      credit: "Libretro",
    },
  ],
};
