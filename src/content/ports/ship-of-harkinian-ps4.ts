import type { Port } from "@/lib/ports/schema";

export const shipOfHarkinianPs4: Port = {
  schema: "port",
  id: "ship-of-harkinian-ps4",
  title: "Ship of Harkinian (PS4)",
  game: "The Legend of Zelda: Ocarina of Time",
  developers: ["alechurri"],
  publisher: "Nintendo",
  originalYear: 1998,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["ps4"],
  status: "beta",
  release: { version: "0.2.0", date: "2026-10-03" },
  sources: ["https://github.com/alechurri/shipofharkinian-ps4"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  downloads: [
    {
      label: "macOS",
      url: "https://github.com/alechurri/shipofharkinian-ps4/releases/download/v0.2.0/IV0000-SOHP00001_00-SHIPOFHARKINIAN0.pkg",
      size: "44.4 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Legend%20of%20Zelda%2C%20The%20-%20Ocarina%20of%20Time%20(USA).png",
      alt: "The Legend of Zelda: Ocarina of Time gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/5/57/The_Legend_of_Zelda_Ocarina_of_Time.jpg",
    alt: "The Legend of Zelda: Ocarina of Time (box art)",
    credit: "Wikipedia",
  },
  summary: "The Legend of Zelda: Ocarina of Time is a 1998 action-adventure game developed and published by Nintendo for the Nintendo 64. It was the first Legend of Zelda game with 3D graphics. It was released in Japan and North America in November 1998 and in PAL regions the following month.",
  summaryEs: "The Legend of Zelda: Ocarina of Time es un videojuego de acción-aventura de 1998 desarrollado por la filial Nintendo EAD y publicado por Nintendo para la consola Nintendo 64. Fue lanzado en Japón el 21 de noviembre de 1998, mientras que a Norteamérica llegó dos días después, el 23 de noviembre, y en Europa se estrenó el 11 de diciembre de ese mismo año. Para el caso de Sudamérica, fue presentado en Chile el 23 de noviembre de 1998 en un evento especial para periodistas.",
  notes: "The Legend of Zelda: Ocarina of Time (Nintendo, 1998) running on PlayStation 4 through source port. Latest release: v0.2.0. You need your own copy of the game.",
  notesEs: "The Legend of Zelda: Ocarina of Time (Nintendo, 1998) en PlayStation 4 mediante port de código. Última release: v0.2.0. Necesitas tu propia copia del juego.",
};
