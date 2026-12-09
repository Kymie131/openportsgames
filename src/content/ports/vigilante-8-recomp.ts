import type { Port } from "@/lib/ports/schema";

export const vigilante8Recomp: Port = {
  schema: "port",
  id: "vigilante-8-recomp",
  title: "Vigilante 8 Recompiled",
  game: "Vigilante 8",
  developers: ["alexbeavs"],
  publisher: "Activision",
  originalYear: 1998,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.3.6", date: "2026-09-04" },
  sources: ["https://github.com/alexbeavs-ps1-ports/vigilante-8-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Vigilante 8 is a 1998 vehicular combat game developed by Luxoflux and published by Activision for PlayStation, Nintendo 64, and Game Boy Color. V8 began life as a port of Interstate '76, but soon spun off into its own entity. Console versions received favorable reviews, and its sequel, Vigilante 8: 2nd Offense, was quickly commissioned and released just over a year later. A remake, Vigilante 8 Arcade, was released in 2008 exclusively for Xbox 360 through Xbox Live Arcade.",
  summaryEs: "Vigilante 8 es un videojuego de combate vehicular desarrollado por Luxoflux y publicado por Activision para PlayStation, Nintendo 64 y Game Boy Color. Es una serie derivada del videojuego Interstate '76, presentando varios de sus conceptos temáticos. El mismo tuvo su posterior secuela, llamada Vigilante 8: 2nd Offense.",
  notes:
    "Recompilation of Vigilante 8 (PS1, Europe SLES-01212) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Vigilante 8 (PS1, Europe SLES-01212) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/vigilante-8-recomp/releases/download/v0.3.6/Vigilante-8-Recomp-0.3.6-windows-x64.zip",
      size: "28.8 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/vigilante-8-recomp/releases/download/v0.3.6/Vigilante-8-Recomp-0.3.6-linux-x64.zip",
      size: "26.7 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/vigilante-8-recomp/releases/download/v0.3.6/Vigilante-8-Recomp-0.3.6-macos-x64.zip",
      size: "24.9 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/vigilante-8-recomp/releases/download/v0.3.6/Vigilante-8-Recomp-0.3.6-macos-arm64.zip",
      size: "24.6 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Vigilante%208%20(Europe).png",
    alt: "Vigilante 8 (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Vigilante%208%20(Europe).png",
      alt: "Vigilante 8 (screenshot)",
      credit: "Libretro",
    },
  ],
};
