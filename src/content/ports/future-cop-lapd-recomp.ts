import type { Port } from "@/lib/ports/schema";

export const futureCopLapdRecomp: Port = {
  schema: "port",
  id: "future-cop-lapd-recomp",
  title: "Future Cop: L.A.P.D. Recompiled",
  game: "Future Cop: L.A.P.D.",
  developers: ["alexbeavs"],
  publisher: "Electronic Arts",
  originalYear: 1998,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.0", date: "2026-09-14" },
  sources: ["https://github.com/alexbeavs-ps1-ports/future-cop-lapd-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Future Cop: LAPD is a third-person shooter developed by EA Redwood Shores and published by Electronic Arts and released first for the PlayStation, then Mac OS and Windows. Future Cop was originally developed as an installment of the Strike series.",
  summaryEs: "Future Cop: LAPD es un videojuego perteneciente al género de disparos en tercera persona, y Videojuegos multijugador de arena de batalla en línea desarrollado por EA Redwood Shores y publicado por Electronic Arts y lanzado primero para la PlayStation 1, luego Mac OS y Microsoft Windows. Future Cop fue desarrollado originalmente como una entrega de la serie Strike.",
  notes:
    "Recompilation of Future Cop: L.A.P.D. (PS1, Europe SLES-01449) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Future Cop: L.A.P.D. (PS1, Europe SLES-01449) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/future-cop-lapd-recomp/releases/download/v0.1.0/futurecoplapd-0.1.0-windows-x64.zip",
      size: "25.8 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/future-cop-lapd-recomp/releases/download/v0.1.0/futurecoplapd-0.1.0-linux-x64.zip",
      size: "23.8 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/future-cop-lapd-recomp/releases/download/v0.1.0/futurecoplapd-0.1.0-macos-x64.zip",
      size: "23.2 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/future-cop-lapd-recomp/releases/download/v0.1.0/futurecoplapd-0.1.0-macos-arm64.zip",
      size: "22.7 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Future%20Cop%20-%20L.A.P.D.%20(Europe)%20(En,Fr).png",
    alt: "Future Cop: L.A.P.D. (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Future%20Cop%20-%20L.A.P.D.%20(Europe)%20(En,Fr).png",
      alt: "Future Cop: L.A.P.D. (screenshot)",
      credit: "Libretro",
    },
  ],
};
