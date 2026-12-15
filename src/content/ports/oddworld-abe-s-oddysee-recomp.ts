import type { Port } from "@/lib/ports/schema";

export const oddworldAbeSOddyseeRecomp: Port = {
  schema: "port",
  id: "oddworld-abe-s-oddysee-recomp",
  title: "Oddworld: Abe's Oddysee Recompiled",
  game: "Oddworld: Abe's Oddysee",
  developers: ["alexbeavs"],
  publisher: "GT Interactive",
  originalYear: 1997,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.5", date: "2026-11-15" },
  sources: ["https://github.com/alexbeavs-ps1-ports/oddworld-abe-s-oddysee-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Oddworld: Abe's Oddysee is a platform video game developed by Oddworld Inhabitants and published by GT Interactive. It was released in 1997 for the PlayStation game console, and computers running MS-DOS and Windows. A Game Boy version was released as Oddworld Adventures in 1998.",
  summaryEs: "Oddworld: Abe's Oddysee fue uno de los primeros videojuegos importantes para la PlayStation de Sony, que posteriormente salió para PC. El juego fue reconocido por su alto nivel gráfico y sonoro con unas excepcionales escenas animadas, explotando al máximo las capacidades de la consola. Estaba prevista también una versión para Sega Saturn pero finalmente fue cancelada por motivos desconocidos.",
  notes:
    "Recompilation of Oddworld: Abe's Oddysee (PS1, USA SLUS-00190) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Oddworld: Abe's Oddysee (PS1, USA SLUS-00190) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/oddworld-abe-s-oddysee-recomp/releases/download/v0.1.3/oddworld-abe-s-oddysee-recomp-0.1.3-windows-x64.zip",
      size: "28.5 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/oddworld-abe-s-oddysee-recomp/releases/download/v0.1.3/oddworld-abe-s-oddysee-recomp-0.1.3-linux-x64.zip",
      size: "26.5 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/oddworld-abe-s-oddysee-recomp/releases/download/v0.1.3/oddworld-abe-s-oddysee-recomp-0.1.3-macos-x64.zip",
      size: "24.7 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/oddworld-abe-s-oddysee-recomp/releases/download/v0.1.3/oddworld-abe-s-oddysee-recomp-0.1.3-macos-arm64.zip",
      size: "24.3 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Oddworld%20-%20Abe's%20Oddysee%20(Europe).png",
    alt: "Oddworld: Abe's Oddysee (box art)",
    credit: "libretro",
  },
  screenshots: [
    {
      src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Snaps/Oddworld%20-%20Abe's%20Oddysee%20(Europe).png",
      alt: "Oddworld: Abe's Oddysee (screenshot)",
      credit: "Libretro",
    },
  ],
};
