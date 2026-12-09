import type { Port } from "@/lib/ports/schema";

export const dragonBallZUltimateBattle22Recomp: Port = {
  schema: "port",
  id: "dragon-ball-z-ultimate-battle-22-recomp",
  title: "Dragon Ball Z: Ultimate Battle 22 Recompiled",
  game: "Dragon Ball Z: Ultimate Battle 22",
  developers: ["alexbeavs"],
  publisher: "Bandai",
  originalYear: 1995,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: "0.1.0", date: "2026-09-14" },
  sources: ["https://github.com/alexbeavs-ps1-ports/dragon-ball-z-ultimate-battle-22-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  originalSystems: ["PlayStation"],
  summary: "Dragon Ball Z: Ultimate Battle 22 is a 1995 fighting video game developed by Tose and published by Bandai and Infogrames for the PlayStation. Based upon Akira Toriyama's Dragon Ball franchise, its gameplay is similar to the Super Butōden sub-series, consisting of one-on-one fights with a main six-button configuration, featuring special moves, as well as five playable modes.",
  summaryEs: "Dragon Ball Z: Ultimate Battle 22 es un videojuego de lucha basado en la serie de televisión Dragon Ball Z para la consola PlayStation, que obtuvo críticas muy negativas de la prensa especializada. Fue programado por TOSE y distribuido por Bandai. Se lanzó en Japón en 1995 y en Europa en 1996. Un tiempo más tarde, en el año 2003, la compañía Atari reeditó este juego para Norteamérica a precio reducido. También fue reeditado en el mismo año en Europa.",
  notes:
    "Recompilation of Dragon Ball Z: Ultimate Battle 22 (PS1, Europe SLES-03736) with PSXRecomp. The releases are build-it-yourself kits: you supply your disc and a compatible BIOS, and the game is generated and compiled on your machine. It is the framework's base recompilation, with no per-game enhancements.",
  notesEs:
    "Recompilación de Dragon Ball Z: Ultimate Battle 22 (PS1, Europe SLES-03736) con PSXRecomp. Las releases son kits de compilación propia: aportas tu disco y una BIOS compatible, y el juego se genera y compila en tu equipo. Es la recompilación base del framework, sin mejoras por juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/alexbeavs-ps1-ports/dragon-ball-z-ultimate-battle-22-recomp/releases/download/v0.1.0/dragonballzultimatebattle22-0.1.0-windows-x64.zip",
      size: "25.8 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/alexbeavs-ps1-ports/dragon-ball-z-ultimate-battle-22-recomp/releases/download/v0.1.0/dragonballzultimatebattle22-0.1.0-linux-x64.zip",
      size: "23.8 MB",
    },
    {
      label: "macOS x64",
      url: "https://github.com/alexbeavs-ps1-ports/dragon-ball-z-ultimate-battle-22-recomp/releases/download/v0.1.0/dragonballzultimatebattle22-0.1.0-macos-x64.zip",
      size: "23.2 MB",
    },
    {
      label: "macOS arm64",
      url: "https://github.com/alexbeavs-ps1-ports/dragon-ball-z-ultimate-battle-22-recomp/releases/download/v0.1.0/dragonballzultimatebattle22-0.1.0-macos-arm64.zip",
      size: "22.7 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Dragon%20Ball%20Z%20-%20Ultimate%20Battle%2022%20(Europe).png",
    alt: "Dragon Ball Z: Ultimate Battle 22 (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Dragon%20Ball%20Z%20-%20Ultimate%20Battle%2022%20(Europe).png",
      alt: "Dragon Ball Z: Ultimate Battle 22 (screenshot)",
      credit: "Libretro",
    },
  ],
};
