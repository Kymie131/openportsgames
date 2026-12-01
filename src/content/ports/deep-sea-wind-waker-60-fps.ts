import type { Port } from "@/lib/ports/schema";

export const deepSeaWindWaker60Fps: Port = {
  schema: "port",
  id: "deep-sea-wind-waker-60-fps",
  title: "Deep Sea (Wind Waker, 60 fps)",
  game: "The Legend of Zelda: The Wind Waker",
  developers: ["AH64-dll"],
  publisher: "Nintendo",
  originalYear: 2002,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/AH64-dll/DeepSea"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["GameCube"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/The%20Legend%20of%20Zelda_%20The%20Wind%20Waker%20(USA).png",
      alt: "The Legend of Zelda: The Wind Waker gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/7/79/The_Legend_of_Zelda_The_Wind_Waker.jpg",
    alt: "The Legend of Zelda: The Wind Waker (box art)",
    credit: "Wikipedia",
  },
  summary: "The Legend of Zelda: The Wind Waker is a 2002 action-adventure game developed and published by Nintendo for the GameCube. An installment in The Legend of Zelda series, it was released in Japan on December 13, 2002, in North America on March 23, 2003, and in Europe on May 2, 2003.",
  summaryEs: "The Legend of Zelda: The Wind Waker, conocido en Japón como Zelda no Densetsu: Kaze no Takuto , es un videojuego de acción-aventura de 2002 desarrollado por la filial EAD y distribuido por Nintendo para la videoconsola Nintendo GameCube. Es el décimo lanzamiento de la franquicia The Legend of Zelda y la precuela directa de The Legend of Zelda: Phantom Hourglass, de Nintendo DS.",
  notes: "The Legend of Zelda: The Wind Waker (Nintendo, 2002) running on Windows through static recompilation. You need your own copy of the game.",
  notesEs: "The Legend of Zelda: The Wind Waker (Nintendo, 2002) en Windows mediante recompilación estática. Necesitas tu propia copia del juego.",
};
