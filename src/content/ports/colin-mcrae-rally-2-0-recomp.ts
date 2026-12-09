import type { Port } from "@/lib/ports/schema";

export const colinMcraeRally20Recomp: Port = {
  schema: "port",
  id: "colin-mcrae-rally-2-0-recomp",
  title: "Colin McRae Rally 2.0 Recompiled",
  game: "Colin McRae Rally 2.0",
  developers: ["alexbeavs"],
  publisher: "Codemasters",
  originalYear: 2000,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.3.6", date: "2026-09-04" },
  sources: ["https://github.com/alexbeavs-ps1-ports/colin-mcrae-rally-2-0-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Colin McRae Rally 2.0 is a racing video game developed and published by Codemasters for PlayStation, Microsoft Windows and Game Boy Advance.",
  summaryEs: "Colin McRae Rally 2.0 es un videojuego de carreras y el segundo juego de la serie Colin McRae Rally, desarrollado y publicado por Codemasters. Originalmente lanzado en Europa el 7 de julio de 2000 para PlayStation, también fue lanzado para PC y Game Boy Advance incluso en Norte y Latinoamérica.",
  notes:
    "Recompilation of Colin McRae Rally 2.0 (PS1, USA SLUS-01222) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Colin McRae Rally 2.0 (PS1, USA SLUS-01222) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/colin-mcrae-rally-2-0-recomp/releases/download/v0.3.6/Colin-McRae-Rally-2-0-Recomp-0.3.6-windows-x64.zip",
      size: "28.8 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/colin-mcrae-rally-2-0-recomp/releases/download/v0.3.6/Colin-McRae-Rally-2-0-Recomp-0.3.6-linux-x64.zip",
      size: "26.7 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/colin-mcrae-rally-2-0-recomp/releases/download/v0.3.6/Colin-McRae-Rally-2-0-Recomp-0.3.6-macos-x64.zip",
      size: "24.9 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/colin-mcrae-rally-2-0-recomp/releases/download/v0.3.6/Colin-McRae-Rally-2-0-Recomp-0.3.6-macos-arm64.zip",
      size: "24.6 MB",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Colin%20McRae%20Rally%202.0%20(Europe)%20(En,Fr,De,Es,It)%20(Rev%201).png",
    alt: "Colin McRae Rally 2.0 (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Colin%20McRae%20Rally%202.0%20(Europe)%20(En,Fr,De,Es,It)%20(Rev%201).png",
      alt: "Colin McRae Rally 2.0 (screenshot)",
      credit: "Libretro",
    },
  ],
};
