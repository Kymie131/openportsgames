import type { Port } from "@/lib/ports/schema";

export const jackieChanStuntmasterRecomp: Port = {
  schema: "port",
  id: "jackie-chan-stuntmaster-recomp",
  title: "Jackie Chan Stuntmaster Recompiled",
  game: "Jackie Chan Stuntmaster",
  developers: ["alexbeavs"],
  publisher: "Midway",
  originalYear: 2000,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.4", date: "2026-11-15" },
  sources: ["https://github.com/alexbeavs-ps1-ports/jackie-chan-stuntmaster-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Jackie Chan Stuntmaster is a 2000 beat 'em up platform video game developed by Radical Entertainment for the PlayStation. Midway Games released it in North America while Sony Computer Entertainment released it in Europe.",
  summaryEs: "Jackie Chan Stuntmaster es un juego de peleas beat em'up para PlayStation basado en el actor y artista marcial Jackie Chan.",
  notes:
    "Recompilation of Jackie Chan Stuntmaster (PS1, USA SLUS-00684) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Jackie Chan Stuntmaster (PS1, USA SLUS-00684) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/jackie-chan-stuntmaster-recomp/releases/download/v0.1.2/jackie-chan-stuntmaster-recomp-0.1.2-windows-x64.zip",
      size: "28.5 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/jackie-chan-stuntmaster-recomp/releases/download/v0.1.2/jackie-chan-stuntmaster-recomp-0.1.2-linux-x64.zip",
      size: "26.5 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/jackie-chan-stuntmaster-recomp/releases/download/v0.1.2/jackie-chan-stuntmaster-recomp-0.1.2-macos-x64.zip",
      size: "24.7 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/jackie-chan-stuntmaster-recomp/releases/download/v0.1.2/jackie-chan-stuntmaster-recomp-0.1.2-macos-arm64.zip",
      size: "24.3 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Jackie%20Chan%20Stuntmaster%20(Europe).png",
    alt: "Jackie Chan Stuntmaster (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Jackie%20Chan%20Stuntmaster%20(Europe).png",
      alt: "Jackie Chan Stuntmaster (screenshot)",
      credit: "Libretro",
    },
  ],
};
