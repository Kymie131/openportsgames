import type { Port } from "@/lib/ports/schema";

export const dukeNukemLandOfTheBabesRecomp: Port = {
  schema: "port",
  id: "duke-nukem-land-of-the-babes-recomp",
  title: "Duke Nukem: Land of the Babes Recompiled",
  game: "Duke Nukem: Land of the Babes",
  developers: ["alexbeavs"],
  publisher: "GT Interactive",
  originalYear: 2000,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.3.6", date: "2026-09-04" },
  sources: ["https://github.com/alexbeavs-ps1-ports/duke-nukem-land-of-the-babes-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Duke Nukem: Land of the Babes is a 2000 third-person shooter video game developed by n-Space and published by Infogrames for the PlayStation. A spin-off of 3D Realms' Duke Nukem series, it received mostly negative reviews.",
  summaryEs: "Duke Nukem: Land of The Babes es un videojuego de la serie Duke Nukem del año 2000. Este juego es una secuela directa del videojuego sacado el año 1998, Duke Nukem: Time to Kill.",
  notes:
    "Recompilation of Duke Nukem: Land of the Babes (PS1, USA SLUS-01002) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Duke Nukem: Land of the Babes (PS1, USA SLUS-01002) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/duke-nukem-land-of-the-babes-recomp/releases/download/v0.3.6/Duke-Nukem-Land-of-the-Babes-Recomp-0.3.6-windows-x64.zip",
      size: "28.8 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/duke-nukem-land-of-the-babes-recomp/releases/download/v0.3.6/Duke-Nukem-Land-of-the-Babes-Recomp-0.3.6-linux-x64.zip",
      size: "26.7 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/duke-nukem-land-of-the-babes-recomp/releases/download/v0.3.6/Duke-Nukem-Land-of-the-Babes-Recomp-0.3.6-macos-x64.zip",
      size: "24.9 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/duke-nukem-land-of-the-babes-recomp/releases/download/v0.3.6/Duke-Nukem-Land-of-the-Babes-Recomp-0.3.6-macos-arm64.zip",
      size: "24.6 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Duke%20Nukem%20-%20Land%20of%20the%20Babes%20(Europe)%20(En,Fr,De,Es,It).png",
    alt: "Duke Nukem: Land of the Babes (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Duke%20Nukem%20-%20Land%20of%20the%20Babes%20(Europe)%20(En,Fr,De,Es,It).png",
      alt: "Duke Nukem: Land of the Babes (screenshot)",
      credit: "Libretro",
    },
  ],
};
