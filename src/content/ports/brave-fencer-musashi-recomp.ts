import type { Port } from "@/lib/ports/schema";

export const braveFencerMusashiRecomp: Port = {
  schema: "port",
  id: "brave-fencer-musashi-recomp",
  title: "Brave Fencer Musashi Recompiled",
  game: "Brave Fencer Musashi",
  developers: ["alexbeavs"],
  publisher: "Square",
  originalYear: 1998,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.3", date: "2026-09-30" },
  sources: ["https://github.com/alexbeavs-ps1-ports/brave-fencer-musashi-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Brave Fencer Musashi is a 1998 platform video game developed and published by Square for the PlayStation. The game involves real-time sword-based combat in a 3D environment; it also features segments of voiced over dialogue and role-playing game elements such as a day-night cycle and resting to restore energy.",
  summaryEs: "Brave Fencer Musashi es un videojuego de rol de acción desarrollado y publicado por Square en 1998 para la consola doméstica PlayStation. El juego implica combates con espadas en tiempo real en un entorno 3D; también presenta segmentos de diálogos con voz y elementos de juegos de rol, como un ciclo día-noche y descanso para recuperar energía.",
  notes:
    "Recompilation of Brave Fencer Musashi (PS1, USA SLUS-00726) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Brave Fencer Musashi (PS1, USA SLUS-00726) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/brave-fencer-musashi-recomp/releases/download/v0.1.3/brave-fencer-musashi-recomp-0.1.3-windows-x64.zip",
      size: "28.5 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/brave-fencer-musashi-recomp/releases/download/v0.1.3/brave-fencer-musashi-recomp-0.1.3-linux-x64.zip",
      size: "26.5 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/brave-fencer-musashi-recomp/releases/download/v0.1.3/brave-fencer-musashi-recomp-0.1.3-macos-x64.zip",
      size: "24.7 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/brave-fencer-musashi-recomp/releases/download/v0.1.3/brave-fencer-musashi-recomp-0.1.3-macos-arm64.zip",
      size: "24.4 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Brave%20Fencer%20Musashi%20(USA).png",
    alt: "Brave Fencer Musashi (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Brave%20Fencer%20Musashi%20(USA).png",
      alt: "Brave Fencer Musashi (screenshot)",
      credit: "Libretro",
    },
  ],
};
