import type { Port } from "@/lib/ports/schema";

export const theMummyRecomp: Port = {
  schema: "port",
  id: "the-mummy-recomp",
  title: "The Mummy Recompiled",
  game: "The Mummy",
  developers: ["alexbeavs"],
  publisher: "Konami",
  originalYear: 2000,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.3.6", date: "2026-09-04" },
  sources: ["https://github.com/alexbeavs-ps1-ports/the-mummy-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "The Mummy is a 2000 action-adventure video game for PlayStation, Microsoft Windows and Game Boy Color based on the 1999 film of the same name. It was published by Konami.",
  summaryEs: "The Mummy es un videojuego de acción y aventura publicado por Konami en 2000.",
  notes:
    "Recompilation of The Mummy (PS1, USA SLUS-01187) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de The Mummy (PS1, USA SLUS-01187) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/the-mummy-recomp/releases/download/v0.3.6/The-Mummy-Recomp-0.3.6-windows-x64.zip",
      size: "28.8 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/the-mummy-recomp/releases/download/v0.3.6/The-Mummy-Recomp-0.3.6-linux-x64.zip",
      size: "26.8 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/the-mummy-recomp/releases/download/v0.3.6/The-Mummy-Recomp-0.3.6-macos-x64.zip",
      size: "24.9 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/the-mummy-recomp/releases/download/v0.3.6/The-Mummy-Recomp-0.3.6-macos-arm64.zip",
      size: "24.6 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Mummy%2C%20The%20(USA).png",
      alt: "The Mummy gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/d/db/The_Mummy_video_game_cover.jpeg",
    alt: "The Mummy (box art)",
    credit: "Wikipedia",
  },
};
