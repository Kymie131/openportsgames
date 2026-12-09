import type { Port } from "@/lib/ports/schema";

export const quakeIiRecomp: Port = {
  schema: "port",
  id: "quake-ii-recomp",
  title: "Quake II Recompiled",
  game: "Quake II",
  developers: ["alexbeavs"],
  publisher: "Activision",
  originalYear: 1999,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.2", date: "2026-09-04" },
  sources: ["https://github.com/alexbeavs-ps1-ports/quake-ii-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Quake II is a 1997 first-person shooter game developed by id Software and published by Activision. It is the second installment of the Quake series, following Quake. Developed over the course of a year, Quake II was released on December 9, 1997. In contrast to the first game, which featured a combination of science fiction and fantasy elements, Quake II entirely drops the latter elements and is set during humankind's war against a rogue alien race known as the Strogg, half-mutant half-machine creatures whose homeplanet, Stroggos, is the target of the humans' invasion force.",
  summaryEs: "Quake II es un videojuego de disparos en primera persona desarrollado por id Software y distribuido por Activision en 1997. Aunque usa el nombre de Quake, también de id Software y es considerado, de hecho como su secuela, su historia se aparta totalmente del ambiente mítico-medieval visto en Quake para adentrarse en la ciencia ficción",
  notes:
    "Recompilation of Quake II (PS1, USA SLUS-00757) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Quake II (PS1, USA SLUS-00757) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/quake-ii-recomp/releases/download/v0.1.2/quake-ii-recomp-0.1.2-windows-x64.zip",
      size: "28.5 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/quake-ii-recomp/releases/download/v0.1.2/quake-ii-recomp-0.1.2-linux-x64.zip",
      size: "26.5 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/quake-ii-recomp/releases/download/v0.1.2/quake-ii-recomp-0.1.2-macos-x64.zip",
      size: "24.7 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/quake-ii-recomp/releases/download/v0.1.2/quake-ii-recomp-0.1.2-macos-arm64.zip",
      size: "24.4 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Quake%20II%20(Europe).png",
    alt: "Quake II (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Quake%20II%20(Europe).png",
      alt: "Quake II (screenshot)",
      credit: "Libretro",
    },
  ],
};
