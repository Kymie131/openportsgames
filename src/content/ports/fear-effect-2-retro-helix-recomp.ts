import type { Port } from "@/lib/ports/schema";

export const fearEffect2RetroHelixRecomp: Port = {
  schema: "port",
  id: "fear-effect-2-retro-helix-recomp",
  title: "Fear Effect 2: Retro Helix Recompiled",
  game: "Fear Effect 2: Retro Helix",
  developers: ["alexbeavs"],
  publisher: "Eidos Interactive",
  originalYear: 2001,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.0", date: "2026-09-14" },
  sources: ["https://github.com/alexbeavs-ps1-ports/fear-effect-2-retro-helix-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Fear Effect 2: Retro Helix is a 2001 action-adventure video game developed by Kronos Digital Entertainment and published by Eidos Interactive for the PlayStation. The game serves as a prequel to Fear Effect (2000).",
  summaryEs: "Fear Effect 2: Retro Helix es un videojuego del 2001 para la PlayStation. Fue desarrollado por Kronos Digital Entertainment y publicado por Eidos Interactive. Fear Effect 2 es una precuela de los eventos sucedidos en Fear Effect.",
  notes:
    "Recompilation of Fear Effect 2: Retro Helix (PS1, USA SLUS-01266 / SLUS-01275) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Fear Effect 2: Retro Helix (PS1, USA SLUS-01266 / SLUS-01275) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/fear-effect-2-retro-helix-recomp/releases/download/v0.1.0/feareffect2retrohelix-0.1.0-windows-x64.zip",
      size: "25.8 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/fear-effect-2-retro-helix-recomp/releases/download/v0.1.0/feareffect2retrohelix-0.1.0-linux-x64.zip",
      size: "23.8 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/fear-effect-2-retro-helix-recomp/releases/download/v0.1.0/feareffect2retrohelix-0.1.0-macos-x64.zip",
      size: "23.2 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/fear-effect-2-retro-helix-recomp/releases/download/v0.1.0/feareffect2retrohelix-0.1.0-macos-arm64.zip",
      size: "22.7 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Fear%20Effect%202%20-%20Retro%20Helix%20(USA).png",
      alt: "Fear Effect 2: Retro Helix gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Fear%20Effect%202%20-%20Retro%20Helix%20(Europe)%20(En,Fr,De).png",
    alt: "Fear Effect 2: Retro Helix (box art)",
    credit: "Box art",
  },
};
