import type { Port } from "@/lib/ports/schema";

export const twilightPrincessDusklightDualScreen: Port = {
  schema: "port",
  id: "twilight-princess-dusklight-dual-screen",
  title: "Twilight Princess (Dusklight Dual Screen)",
  game: "The Legend of Zelda: Twilight Princess",
  developers: ["igawa6"],
  publisher: "Nintendo",
  originalYear: 2006,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "2.0.3-ds-3.0.3", date: "2026-10-06" },
  sources: ["https://github.com/igawa6/dusklight"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-22",
  originalSystems: ["GameCube"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/igawa6/dusklight/releases/download/v2.0.3-ds-3.0.3/dusklight-v2.0.3-ds-3.0.3.apk",
      size: "61.5 MB",
    },
  ],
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
  notes: "Android fork of Dusklight (Twilight Princess) with a second-screen layout for dual-screen handhelds such as the AYN Thor. Requires your own game files.",
  notesEs: "Fork para Android de Dusklight (Twilight Princess) con diseño de segunda pantalla para handhelds de doble pantalla como la AYN Thor. Requiere tus propios archivos del juego.",
};
