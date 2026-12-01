import type { Port } from "@/lib/ports/schema";

export const GauntletDarkLegacy: Port = {
  schema: "port",
  id: "gauntlet-dark-legacy",
  title: "Gauntlet Dark Legacy",
  game: "Gauntlet Dark Legacy",
  developers: ["sabishii-bit"],
  publisher: "Midway Games",
  originalYear: 2001,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/sabishii-bit/Gauntlet-Dark-Legacy-Decompilation"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["GameCube"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/Gauntlet%20-%20Dark%20Legacy%20(USA).png",
      alt: "Gauntlet Dark Legacy gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/e/e4/Gauntlet_Dark_Legacy_Coverart.png",
    alt: "Gauntlet Dark Legacy (cover)",
    credit: "Wikipedia",
  },
  summary: "Gauntlet Dark Legacy is a 2000 hack and slash video game developed by Midway Games West and published by Midway for arcades. It is the seventh title in the Gauntlet series, and an expansion of 1998's Gauntlet Legends. The game adds five new levels, and four new character classes: Dwarf, Knight, Jester, and Sorceress. It also adds a large number of secret characters, some of which can be unlocked in the game, while others are only accessible by entering specific cheat codes.",
  summaryEs: "Gauntlet Dark Legacy es un videojuego de acción y aventura publicado por Midway Games en 2001.",
  notes: "Decompilation project of Gauntlet: Dark Legacy for the Nintendo Gamecube.",
  notesEs: "Proyecto de decompilación de Gauntlet: Dark Legacy para Nintendo GameCube.",
};
