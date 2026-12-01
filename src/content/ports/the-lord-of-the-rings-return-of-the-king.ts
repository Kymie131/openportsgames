import type { Port } from "@/lib/ports/schema";

export const TheLordOfTheRingsReturnOfTheKing: Port = {
  schema: "port",
  id: "the-lord-of-the-rings-return-of-the-king",
  title: "The Lord of the Rings: Return of the King",  game: "The Lord of the Rings: The Return of the King",
  developers: ["crimsonmagick"],  publisher: "Electronic Arts",  originalYear: 2003,
  portType: "decompilation",  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/crimsonmagick/lotr-rotk"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,  originalSystems: ["GameCube"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/Lord%20of%20the%20Rings%2C%20The%20-%20The%20Return%20of%20the%20King%20(USA).png",
      alt: "The Lord of the Rings: The Return of the King gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/4/48/Lord_Rings_Return_King.jpg",
    alt: "The Lord of the Rings: Return of the King (box art)",
    credit: "Wikipedia",
  },  summary: "The Lord of the Rings: The Return of the King is a 2003 action game developed by EA Redwood Shores and published by Electronic Arts. It adapts the final film with hack-and-slash combat, cooperative play and several playable heroes.",  summaryEs: "The Lord of the Rings: The Return of the King es un juego de acción de 2003 desarrollado por EA Redwood Shores y publicado por Electronic Arts. Adapta la última película con combate hack-and-slash, cooperativo y varios héroes jugables.",  notes: "Decompilation of The Lord of the Rings: Return of the King.",
  notesEs: "Decompilación de The Lord of the Rings: The Return of the King.",
};
