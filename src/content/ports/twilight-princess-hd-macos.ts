import type { Port } from "@/lib/ports/schema";

export const twilightPrincessHdMacos: Port = {
  schema: "port",
  id: "twilight-princess-hd-macos",
  title: "Twilight Princess HD (macOS)",
  game: "The Legend of Zelda: Twilight Princess HD",
  developers: ["AsadSi"],
  publisher: "Nintendo",
  originalYear: 2016,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/AsadSi/twilight-princess-hd-recomp"],
  license: { spdx: "MPL-2.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Wii U"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii_U/master/Named_Snaps/Legend%20of%20Zelda%2C%20The%20-%20Twilight%20Princess%20HD%20(USA)%20(En%2CFr%2CEs)%20(Rev%202).png",
      alt: "The Legend of Zelda: Twilight Princess HD gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/0/0e/The_Legend_of_Zelda_Twilight_Princess_Game_Cover.jpg",
    alt: "The Legend of Zelda: Twilight Princess HD (box art)",
    credit: "Wikipedia",
  },
  summary: "The Legend of Zelda: Twilight Princess is a 2006 action-adventure game developed and published by Nintendo for the GameCube and Wii. Originally planned for release exclusively on the GameCube in November 2005, Nintendo delayed the release to refine the game, add more content and port it to the Wii. The Wii version was a launch game in North America in November 2006 and in Japan, Europe and Australia the following month. The GameCube version was released in December 2006 as the final first-party game for the console.",
  summaryEs: "The Legend of Zelda: Twilight Princess HD es un videojuego de acción y aventura publicado por Nintendo en 2016.",
  notes: "The Legend of Zelda: Twilight Princess HD (Nintendo, 2016) running on macOS through static recompilation. You need your own copy of the game.",
  notesEs: "The Legend of Zelda: Twilight Princess HD (Nintendo, 2016) en macOS mediante recompilación estática. Necesitas tu propia copia del juego.",
};
