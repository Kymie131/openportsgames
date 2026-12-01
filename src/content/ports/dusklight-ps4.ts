import type { Port } from "@/lib/ports/schema";

export const dusklightPs4: Port = {
  schema: "port",
  id: "dusklight-ps4",
  title: "Dusklight (PS4)",
  game: "The Legend of Zelda: Twilight Princess",
  developers: ["BgbrhrWatchinOVO"],
  publisher: "Nintendo",
  originalYear: 2006,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["ps4"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/BgbrhrWatchinOVO/dusklight-ps4"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["GameCube"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/The%20Legend%20of%20Zelda_%20Twilight%20Princess%20(USA).png",
      alt: "The Legend of Zelda: Twilight Princess gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/0/0e/The_Legend_of_Zelda_Twilight_Princess_Game_Cover.jpg",
    alt: "The Legend of Zelda: Twilight Princess (box art)",
    credit: "Wikipedia",
  },
  summary: "The Legend of Zelda: Twilight Princess is a 2006 action-adventure game developed and published by Nintendo for the GameCube and Wii. Originally planned for release exclusively on the GameCube in November 2005, Nintendo delayed the release to refine the game, add more content and port it to the Wii. The Wii version was a launch game in North America in November 2006 and in Japan, Europe and Australia the following month. The GameCube version was released in December 2006 as the final first-party game for the console.",
  summaryEs: "The Legend of Zelda: Twilight Princess es un videojuego de acción-aventura de 2006 desarrollado por la filial EAD y distribuido por Nintendo para las videoconsolas GameCube y Wii (2006). Es el decimotercer lanzamiento de la franquicia The Legend of Zelda y el undécimo juego de su línea principal.",
  notes: "The Legend of Zelda: Twilight Princess (Nintendo, 2006) running on PlayStation 4 through static recompilation. Latest release: Release. You need your own copy of the game.",
  notesEs: "The Legend of Zelda: Twilight Princess (Nintendo, 2006) en PlayStation 4 mediante recompilación estática. Última release: Release. Necesitas tu propia copia del juego.",
};
