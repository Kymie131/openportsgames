import type { Port } from "@/lib/ports/schema";

export const armoredCoreProjectPhantasmaRecomp: Port = {
  schema: "port",
  id: "armored-core-project-phantasma-recomp",
  title: "Armored Core: Project Phantasma Recompiled",
  game: "Armored Core: Project Phantasma",
  developers: ["alexbeavs"],
  publisher: "ASCII Entertainment",
  originalYear: 1997,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.0", date: "2026-09-14" },
  sources: ["https://github.com/alexbeavs-ps1-ports/armored-core-project-phantasma-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Armored Core: Project Phantasma is a 1997 third-person shooter mecha video game developed and published by FromSoftware for the PlayStation. Project Phantasma is the second entry in the Armored Core series and a prequel to the original Armored Core. The game was not released in Europe.",
  summaryEs: "Armored Core: Project Phantasma es un videojuego de 1997 para la PlayStation. Este es parte de la serie Armored Core.",
  notes:
    "Recompilation of Armored Core: Project Phantasma (PS1, USA SLUS-00670) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Armored Core: Project Phantasma (PS1, USA SLUS-00670) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/armored-core-project-phantasma-recomp/releases/download/v0.1.0/armoredcoreprojectphantasma-0.1.0-windows-x64.zip",
      size: "25.8 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/armored-core-project-phantasma-recomp/releases/download/v0.1.0/armoredcoreprojectphantasma-0.1.0-linux-x64.zip",
      size: "23.8 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/armored-core-project-phantasma-recomp/releases/download/v0.1.0/armoredcoreprojectphantasma-0.1.0-macos-x64.zip",
      size: "23.2 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/armored-core-project-phantasma-recomp/releases/download/v0.1.0/armoredcoreprojectphantasma-0.1.0-macos-arm64.zip",
      size: "22.7 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Armored%20Core%20-%20Project%20Phantasma%20(Japan)%20(Rev%201).png",
    alt: "Armored Core: Project Phantasma (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Armored%20Core%20-%20Project%20Phantasma%20(Japan)%20(Rev%201).png",
      alt: "Armored Core: Project Phantasma (screenshot)",
      credit: "Libretro",
    },
  ],
};
