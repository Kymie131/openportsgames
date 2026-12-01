import type { Port } from "@/lib/ports/schema";

export const omegakatana92BattleArenaToshindenGbRecomp: Port = {
  schema: "port",
  id: "omegakatana92-battle-arena-toshinden-gb-recomp",
  title: "Battle Arena Toshinden",
  game: "Battle Arena Toshinden",
  developers: ["omegakatana92"],
  publisher: "Takara",
  originalYear: 1995,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/omegakatana92/Battle-Arena-Toshinden-GB-Recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  wip: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation"],
  summary: "Battle Arena Toshinden, released as Toh Shin Den in Japan, is a 1995 fighting video game developed by Tamsoft and published by Takara for the PlayStation. The first game of its respective series, it was one of the first fighting games, after Virtua Fighter on arcade and console, to boast polygonal characters in a 3D environment, and features a sidestep maneuver which is credited for taking the genre into \"true 3D.\"",
  summaryEs: "Battle Arena Toshinden es un videojuego de lucha con armas creado y publicado en 1995 por Takara. Fue uno de los primeros juegos de lucha poligonales en 3D y apareció en PlayStation. Fue fuertemente promocionado por Sony como uno de los primeros juegos punteros de la consola. También aparecieron versiones para Sega Saturn, PC e incluso Game Boy.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/omegakatana92/Battle-Arena-Toshinden-GB-Recomp/releases/download/Battle_Arena_Toshiden_G_B/Battle.Arena.Toshinden.1.2.zip",
      size: "24.3 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/omegakatana92/Battle-Arena-Toshinden-GB-Recomp/releases/download/Battle_Arena_Toshiden_G_B/Battle.Arena.Toshinden.GB.zip",
      size: "23.5 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Battle%20Arena%20Toshinden%20(USA).png",
      alt: "Battle Arena Toshinden gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/BattleArenaToshinden.svg/960px-BattleArenaToshinden.svg.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    alt: "Battle Arena Toshinden (box art)",
    credit: "Wikipedia",
  },
  notes: "Battle Arena Toshinden: static recompilation by omegakatana92 for Windows, Linux. Bring your own copy of the game.",
  notesEs: "Battle Arena Toshinden: recompilación estática de omegakatana92 para Windows, Linux. Aporta tu propia copia del juego.",
};
