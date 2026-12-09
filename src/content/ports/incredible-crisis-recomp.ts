import type { Port } from "@/lib/ports/schema";

export const incredibleCrisisRecomp: Port = {
  schema: "port",
  id: "incredible-crisis-recomp",
  title: "Incredible Crisis Recompiled",
  game: "Incredible Crisis",
  developers: ["alexbeavs"],
  publisher: "Titus Interactive",
  originalYear: 1999,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.0", date: "2026-09-14" },
  sources: ["https://github.com/alexbeavs-ps1-ports/incredible-crisis-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Incredible Crisis, known in Japan as Tondemo Crisis! , is a PlayStation video game developed by Polygon Magic. The game was published in Japan by Tokuma Shoten on June 24, 1999. Translated versions were released by Titus Interactive in North America and Europe throughout November 2000.",
  summaryEs: "Incredible Crisis es un videojuego de acción y aventura publicado por Tokuma Shoten en 1999.",
  notes:
    "Recompilation of Incredible Crisis (PS1, USA SLUS-01225) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Incredible Crisis (PS1, USA SLUS-01225) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/incredible-crisis-recomp/releases/download/v0.1.0/incrediblecrisis-0.1.0-windows-x64.zip",
      size: "25.8 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/incredible-crisis-recomp/releases/download/v0.1.0/incrediblecrisis-0.1.0-linux-x64.zip",
      size: "23.8 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/incredible-crisis-recomp/releases/download/v0.1.0/incrediblecrisis-0.1.0-macos-x64.zip",
      size: "23.2 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/incredible-crisis-recomp/releases/download/v0.1.0/incrediblecrisis-0.1.0-macos-arm64.zip",
      size: "22.7 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Incredible%20Crisis%20(Europe)%20(En,Fr,De,Es,It).png",
    alt: "Incredible Crisis (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Incredible%20Crisis%20(Europe)%20(En,Fr,De,Es,It).png",
      alt: "Incredible Crisis (screenshot)",
      credit: "Libretro",
    },
  ],
};
