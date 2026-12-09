import type { Port } from "@/lib/ports/schema";

export const syphonFilter3Recomp: Port = {
  schema: "port",
  id: "syphon-filter-3-recomp",
  title: "Syphon Filter 3 Recompiled",
  game: "Syphon Filter 3",
  developers: ["alexbeavs"],
  publisher: "Sony Computer Entertainment",
  originalYear: 2001,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.3", date: "2026-09-30" },
  sources: ["https://github.com/alexbeavs-ps1-ports/syphon-filter-3-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Syphon Filter 3 is a 2001 third-person shooter video game developed and published by Sony Computer Entertainment for the PlayStation. It is the third installment in the Syphon Filter series and the last to be released on the PlayStation. It was re-released in 2023 for the PlayStation 4 and PlayStation 5.",
  summaryEs: "Syphon Filter 3: Sentencia Final es un videojuego perteneciente al género de aventura en tercera persona para la consola PlayStation 1, realizado por la empresa SCEA. Éste es el tercer videojuego de la saga Syphon Filter, e inicia exactamente donde terminó el Syphon Filter 2.",
  notes:
    "Recompilation of Syphon Filter 3 (PS1, USA SCUS-94640) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Syphon Filter 3 (PS1, USA SCUS-94640) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/syphon-filter-3-recomp/releases/download/v0.1.3/syphon-filter-3-recomp-0.1.3-windows-x64.zip",
      size: "28.5 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/syphon-filter-3-recomp/releases/download/v0.1.3/syphon-filter-3-recomp-0.1.3-linux-x64.zip",
      size: "26.5 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/syphon-filter-3-recomp/releases/download/v0.1.3/syphon-filter-3-recomp-0.1.3-macos-x64.zip",
      size: "24.7 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/syphon-filter-3-recomp/releases/download/v0.1.3/syphon-filter-3-recomp-0.1.3-macos-arm64.zip",
      size: "24.3 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Syphon%20Filter%203%20(Europe).png",
    alt: "Syphon Filter 3 (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Syphon%20Filter%203%20(Europe).png",
      alt: "Syphon Filter 3 (screenshot)",
      credit: "Libretro",
    },
  ],
};
