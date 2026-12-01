import type { Port } from "@/lib/ports/schema";

export const LegoBattles: Port = {
  schema: "port",
  id: "lego-battles",
  title: "Lego Battles",
  game: "Lego Battles",
  developers: ["LiruJ"],
  publisher: "Unknown",
  originalYear: 2000,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/LiruJ/Lego-Battles-Decomp"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo DS"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_DS/master/Named_Snaps/LEGO%20Battles%20(USA)%20(En%2CFr%2CEs).png",
      alt: "Lego Battles gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/0/02/Lego_Battles.jpg",
    alt: "Lego Battles (box art)",
    credit: "Wikipedia",
  },
  summary: "Lego Battles is a Lego-themed real-time strategy video game developed by Hellbent Games and co-published by Warner Bros. Interactive Entertainment and TT Games Publishing in June 2009 for the Nintendo DS. There are a total of three different stories in the game with six different quests and 15 different levels in each quest, with the option of playing as the protagonists or the antagonists of each story. Quests are divided into three acts, each ranging in length of 4-6 levels. The game is based on the buildable toy lines of Lego themes such as Castle, Pirates, and Space themes.",
  summaryEs: "Lego Battles es un videojuego desarrollado por Hellbent Games y co-publicado por TT Games y Warner Bros. Interactive Entertainment. Su lanzamiento fue el 9 de junio de 2009 para la consola portátil Nintendo DS.",
  notes: "A decompilation of the DS game Lego Battles.",
  notesEs: "Una decompilación del juego de DS Lego Battles.",
};
