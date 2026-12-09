import type { Port } from "@/lib/ports/schema";

export const digimonWorld2Recomp: Port = {
  schema: "port",
  id: "digimon-world-2-recomp",
  title: "Digimon World 2 Recompiled",
  game: "Digimon World 2",
  developers: ["alexbeavs"],
  publisher: "Bandai",
  originalYear: 2000,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.0", date: "2026-09-14" },
  sources: ["https://github.com/alexbeavs-ps1-ports/digimon-world-2-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Digimon World 2 is a dungeon crawler video game developed by BEC and published by Bandai for the PlayStation as part of their Digimon series. It is the sequel to the original Digimon World, and was released in Japan in July 2000 and North America the following year in April 2001. The player controls Akira, a Digimon Tamer whose goal is to climb to the top of the Digimon World.",
  summaryEs: "Digimon World 2 es el segundo videojuego de la franquicia Digimon World, con un estilo de juego de calabozos. En esta entrega, el jugador controla a Akira, una joven , miembro de los Guard Tamers, cuyo deber es proteger el Digimundo de cualquier amenaza.",
  notes:
    "Recompilation of Digimon World 2 (PS1, USA SLUS-01193) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Digimon World 2 (PS1, USA SLUS-01193) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/digimon-world-2-recomp/releases/download/v0.1.0/digimonworld2-0.1.0-windows-x64.zip",
      size: "25.8 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/digimon-world-2-recomp/releases/download/v0.1.0/digimonworld2-0.1.0-linux-x64.zip",
      size: "23.8 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/digimon-world-2-recomp/releases/download/v0.1.0/digimonworld2-0.1.0-macos-x64.zip",
      size: "23.2 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/digimon-world-2-recomp/releases/download/v0.1.0/digimonworld2-0.1.0-macos-arm64.zip",
      size: "22.7 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Digimon%20World%202%20(USA).png",
    alt: "Digimon World 2 (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Digimon%20World%202%20(USA).png",
      alt: "Digimon World 2 (screenshot)",
      credit: "Libretro",
    },
  ],
};
