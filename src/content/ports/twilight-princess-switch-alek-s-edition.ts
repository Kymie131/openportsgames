import type { Port } from "@/lib/ports/schema";

export const twilightPrincessSwitchAlekSEdition: Port = {
  schema: "port",
  id: "twilight-princess-switch-alek-s-edition",
  title: "Twilight Princess (Switch, Alek's Edition)",
  game: "The Legend of Zelda: Twilight Princess",
  developers: ["Alexgg1014"],
  publisher: "Nintendo",
  originalYear: 2006,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["switch"],
  status: "beta",
  release: { version: "1.1.3", date: "2026-11-10" },
  sources: ["https://github.com/Alexgg1014/The-Legend-of-Zelda-Twilight-Princess-Alek-s-Ultimate-NX-Edition"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["GameCube"],
  downloads: [
    {
      label: "Switch",
      url: "https://github.com/Alexgg1014/The-Legend-of-Zelda-Twilight-Princess-Alek-s-Ultimate-NX-Edition/releases/download/v1.1.3/dusklight.nro",
      size: "170.7 MB",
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
  notes: "The Legend of Zelda: Twilight Princess (Nintendo, 2006) running on Nintendo Switch through static recompilation. Latest release: v1.0.0-beta.2. You need your own copy of the game.",
  notesEs: "The Legend of Zelda: Twilight Princess (Nintendo, 2006) en Nintendo Switch mediante recompilación estática. Última release: v1.0.0-beta.2. Necesitas tu propia copia del juego.",
};
