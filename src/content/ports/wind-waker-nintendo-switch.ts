import type { Port } from "@/lib/ports/schema";

export const windWakerNintendoSwitch: Port = {
  schema: "port",
  id: "wind-waker-nintendo-switch",
  title: "Wind Waker (Nintendo Switch)",
  game: "The Legend of Zelda: The Wind Waker",
  developers: ["centollOS"],
  publisher: "Nintendo",
  originalYear: 2002,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["switch"],
  status: "beta",
  release: { version: "1.0.2", date: "2026-10-27" },
  sources: ["https://github.com/centollOS/SwitchWaker"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["GameCube"],
  downloads: [
    {
      label: "Switch",
      url: "https://github.com/centollOS/SwitchWaker/releases/download/v1.0.2/SwitchWaker-v1.0.2.zip",
      size: "10.1 MB",
    },
    {
      label: "Switch",
      url: "https://github.com/centollOS/SwitchWaker/releases/download/v1.0.2/SwitchWaker-v1.0.2-switch-eur.zip",
      size: "9.3 MB",
    },
    {
      label: "Switch",
      url: "https://github.com/centollOS/SwitchWaker/releases/download/v1.0.2/SwitchWaker-v1.0.2-switch.zip",
      size: "9.3 MB",
    },
  ],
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
  notes: "The Legend of Zelda: The Wind Waker (Nintendo, 2002) running on Nintendo Switch through static recompilation. Latest release: v0.4.2. You need your own copy of the game.",
  notesEs: "The Legend of Zelda: The Wind Waker (Nintendo, 2002) en Nintendo Switch mediante recompilación estática. Última release: v0.4.2. Necesitas tu propia copia del juego.",
};
