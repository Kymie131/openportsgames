import type { Port } from "@/lib/ports/schema";

export const colonyWarsRecomp: Port = {
  schema: "port",
  id: "colony-wars-recomp",
  title: "Colony Wars Recompiled",
  game: "Colony Wars",
  developers: ["alexbeavs"],
  publisher: "Psygnosis",
  originalYear: 1997,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.1", date: "2026-09-30" },
  sources: ["https://github.com/alexbeavs-ps1-ports/colony-wars-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Colony Wars is a 1997 space combat simulation video game developed and published by Psygnosis for the PlayStation. Players complete space combat missions using preselected starfighters equipped with various weapons. The game features multiple paths of missions and outcomes, depending on the player's performance. It was followed by Colony Wars: Vengeance in 1998, and Colony Wars: Red Sun in 2000.",
  summaryEs: "Colony Wars es un videojuego de disparos publicado por Artdink en 1997.",
  notes:
    "Recompilation of Colony Wars (PS1, USA SLUS-00543 / SLUS-00554) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Colony Wars (PS1, USA SLUS-00543 / SLUS-00554) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/colony-wars-recomp/releases/download/v0.1.1/colony-wars-0.1.1-windows-x64.zip",
      size: "25.0 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/colony-wars-recomp/releases/download/v0.1.1/colony-wars-0.1.1-linux-x64.zip",
      size: "23.1 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/colony-wars-recomp/releases/download/v0.1.1/colony-wars-0.1.1-macos-x64.zip",
      size: "22.5 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/colony-wars-recomp/releases/download/v0.1.1/colony-wars-0.1.1-macos-arm64.zip",
      size: "21.9 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Colony%20Wars%20(USA)%20(Disc%201).png",
      alt: "Colony Wars gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Colony%20Wars%20(USA).png",
    alt: "Colony Wars (box art)",
    credit: "Box art",
  },
};
