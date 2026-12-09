import type { Port } from "@/lib/ports/schema";

export const bushidoBlade2Recomp: Port = {
  schema: "port",
  id: "bushido-blade-2-recomp",
  title: "Bushido Blade 2 Recompiled",
  game: "Bushido Blade 2",
  developers: ["alexbeavs"],
  publisher: "Square",
  originalYear: 1998,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.0", date: "2026-09-14" },
  sources: ["https://github.com/alexbeavs-ps1-ports/bushido-blade-2-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Bushido Blade 2 is a 1998 fighting video game developed by Lightweight and published by Square for the PlayStation. It is the sequel to Bushido Blade, which had been released the previous year. The game was re-released in 2008 for PlayStation Network. The game is similar to the first, except the story and characters expand and relate on two rival clans/gangs/schools; The Narukagami, and the Shainto, in which both clans seek a different journey, while still in opposition of each other and their mission.",
  summaryEs: "Bushido Blade 2 es un videojuego de lucha publicado por Square en 1998.",
  notes:
    "Recompilation of Bushido Blade 2 (PS1, USA SLUS-00663) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Bushido Blade 2 (PS1, USA SLUS-00663) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/bushido-blade-2-recomp/releases/download/v0.1.0/bushidoblade2-0.1.0-windows-x64.zip",
      size: "25.8 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/bushido-blade-2-recomp/releases/download/v0.1.0/bushidoblade2-0.1.0-linux-x64.zip",
      size: "23.8 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/bushido-blade-2-recomp/releases/download/v0.1.0/bushidoblade2-0.1.0-macos-x64.zip",
      size: "23.2 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/bushido-blade-2-recomp/releases/download/v0.1.0/bushidoblade2-0.1.0-macos-arm64.zip",
      size: "22.7 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Bushido%20Blade%202%20(Japan,%20Asia).png",
    alt: "Bushido Blade 2 (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Bushido%20Blade%202%20(Japan,%20Asia).png",
      alt: "Bushido Blade 2 (screenshot)",
      credit: "Libretro",
    },
  ],
};
