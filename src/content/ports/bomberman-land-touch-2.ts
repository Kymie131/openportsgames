import type { Port } from "@/lib/ports/schema";

export const BombermanLandTouch2: Port = {
  schema: "port",
  id: "bomberman-land-touch-2",
  title: "Bomberman Land Touch 2",
  game: "Bomberman Land Touch 2",
  developers: ["gamemasterplc"],
  publisher: "Unknown",
  originalYear: 2000,
  portType: "reimplementation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/gamemasterplc/bltouch2"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo DS"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_DS/master/Named_Snaps/Bomberman%20Land%20Touch%202%20(USA).png",
      alt: "Bomberman Land Touch 2 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/8/8b/Bomberman_Land_Touch_2.jpg",
    alt: "Bomberman Land Touch 2 (box art)",
    credit: "Wikipedia",
  },
  summary: "Bomberman Land Touch! 2 is a puzzle video game for the Nintendo DS released in Japan on July 19, 2007, and in North America, Europe, and Australia in 2008. Part of the Bomberman franchise, it is the sequel to Bomberman Land Touch! and the seventh game in the Bomberman Land series.",
  summaryEs: "Bomberman Land Touch! 2, conocido en Japón como Touch! Bomberman Land Star Bomber's Miracle World, es un videojuego de puzles y minijuegos protagonizado por Bomberman y desarrollado por Hudson Soft para Nintendo DS. Es la secuela directa de Bomberman Land Touch!.",
  notes: 'A reverse engineered implementation of "Bomberman Land Touch 2" for the Nintendo DS.',
  notesEs: "Reimplementación por ingeniería inversa de «Bomberman Land Touch 2» para Nintendo DS.",
};
