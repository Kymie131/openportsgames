import type { Port } from "@/lib/ports/schema";

export const theLostWorldJurassicParkSpecialEditionRecomp: Port = {
  schema: "port",
  id: "the-lost-world-jurassic-park-special-edition-recomp",
  title: "The Lost World: Jurassic Park Special Edition Recompiled",
  game: "The Lost World: Jurassic Park Special Edition",
  developers: ["alexbeavs"],
  publisher: "Electronic Arts",
  originalYear: 1997,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.3.6", date: "2026-09-04" },
  sources: [
    "https://github.com/alexbeavs-ps1-ports/the-lost-world-jurassic-park-special-edition-recomp",
  ],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "The Lost World: Jurassic Park is a 1997 American science fiction action film directed by Steven Spielberg from a screenplay by David Koepp. It is the second film in the Jurassic Park franchise and the original Jurassic Park trilogy, and is loosely based on Michael Crichton's 1995 novel The Lost World. Jeff Goldblum, Richard Attenborough, Joseph Mazzello and Ariana Richards reprise their roles from the original film with Julianne Moore, Pete Postlethwaite, Vince Vaughn and Arliss Howard joining the cast.",
  summaryEs: "El término null, nulo o nil es a menudo utilizado en la computación para hacer referencia a la nada. Su significado y uso varía según el lenguaje de programación.",
  notes:
    "Recompilation of The Lost World: Jurassic Park Special Edition (PS1, USA SLUS-00515) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de The Lost World: Jurassic Park Special Edition (PS1, USA SLUS-00515) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/the-lost-world-jurassic-park-special-edition-recomp/releases/download/v0.3.6/The-Lost-World-Jurassic-Park-Special-Edition-Recomp-0.3.6-windows-x64.zip",
      size: "28.8 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/the-lost-world-jurassic-park-special-edition-recomp/releases/download/v0.3.6/The-Lost-World-Jurassic-Park-Special-Edition-Recomp-0.3.6-linux-x64.zip",
      size: "26.7 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/the-lost-world-jurassic-park-special-edition-recomp/releases/download/v0.3.6/The-Lost-World-Jurassic-Park-Special-Edition-Recomp-0.3.6-macos-x64.zip",
      size: "24.9 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/the-lost-world-jurassic-park-special-edition-recomp/releases/download/v0.3.6/The-Lost-World-Jurassic-Park-Special-Edition-Recomp-0.3.6-macos-arm64.zip",
      size: "24.6 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Lost%20World%2C%20The%20-%20Jurassic%20Park%20-%20Special%20Edition%20(USA).png",
      alt: "The Lost World: Jurassic Park Special Edition gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Lost%20World,%20The%20-%20Jurassic%20Park%20-%20Special%20Edition%20(USA).png",
    alt: "The Lost World: Jurassic Park Special Edition (cover)",
    credit: "Box art",
  },
};
