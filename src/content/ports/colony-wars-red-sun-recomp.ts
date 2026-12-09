import type { Port } from "@/lib/ports/schema";

export const colonyWarsRedSunRecomp: Port = {
  schema: "port",
  id: "colony-wars-red-sun-recomp",
  title: "Colony Wars: Red Sun Recompiled",
  game: "Colony Wars: Red Sun",
  developers: ["alexbeavs"],
  publisher: "Psygnosis",
  originalYear: 2000,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.0", date: "2026-09-14" },
  sources: ["https://github.com/alexbeavs-ps1-ports/colony-wars-red-sun-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Colony Wars: Red Sun is a 2000 space combat simulator video game developed by Psygnosis and published by Sony Computer Entertainment for the PlayStation. It is a sequel to Colony Wars in 1997 and Colony Wars: Vengeance in 1998. Instead of being a starfighter pilot for the League of Free Worlds or the Colonial Navy, the player now assumes the role of a civilian miner-turned-mercenary.",
  summaryEs: "Colony Wars: Red Sun es un videojuego de disparos publicado por Sony Interactive Entertainment en 2000.",
  notes:
    "Recompilation of Colony Wars: Red Sun (PS1, USA SLUS-00866) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Colony Wars: Red Sun (PS1, USA SLUS-00866) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/colony-wars-red-sun-recomp/releases/download/v0.1.0/colonywarsredsun-0.1.0-windows-x64.zip",
      size: "25.8 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/colony-wars-red-sun-recomp/releases/download/v0.1.0/colonywarsredsun-0.1.0-linux-x64.zip",
      size: "23.8 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/colony-wars-red-sun-recomp/releases/download/v0.1.0/colonywarsredsun-0.1.0-macos-x64.zip",
      size: "23.2 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/colony-wars-red-sun-recomp/releases/download/v0.1.0/colonywarsredsun-0.1.0-macos-arm64.zip",
      size: "22.7 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Colony%20Wars%20-%20Red%20Sun%20(Europe).png",
    alt: "Colony Wars: Red Sun (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Colony%20Wars%20-%20Red%20Sun%20(Europe).png",
      alt: "Colony Wars: Red Sun (screenshot)",
      credit: "Libretro",
    },
  ],
};
