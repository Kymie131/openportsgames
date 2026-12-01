import type { Port } from "@/lib/ports/schema";

export const MarioParty6: Port = {
  schema: "port",
  id: "mario-party-6",
  title: "Mario Party 6",
  game: "Mario Party 6",
  developers: ["mariopartyrd"],
  publisher: "Nintendo",
  originalYear: 2004,
  portType: "decompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/mariopartyrd/marioparty6"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo GameCube"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/Mario%20Party%206%20(USA).png",
      alt: "Mario Party 6 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/c/c6/Mario_Party_6_Coverart.png",
    alt: "Mario Party 6 (cover)",
    credit: "Wikipedia",
  },
  summary: "Mario Party 6 is a 2004 party video game developed by Hudson Soft and published by Nintendo for the GameCube. It is the sixth installment in the Mario Party series, the third title in the series for the GameCube, and the first GameCube game to make use of a microphone add-on. The game was released in Japan on November 18, 2004, in North America on December 6, 2004, in Europe on March 18, 2005, and in Australia on September 15, 2005.",
  summaryEs: "Mario Party 6 es la sexta entrega de la saga Mario Party, desarrollada por Hudson Soft y distribuida por Nintendo y es el tercer videojuego de la saga para el Nintendo GameCube. Su lanzamiento original tuvo lugar a finales de 2004 y 18 de marzo de 2005 en Europa.",
  notes: "Decompilation of Mario Party 6 (Other).",
  notesEs: "Decompilación de Mario Party 6 (Other).",
};
