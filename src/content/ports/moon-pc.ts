import type { Port } from "@/lib/ports/schema";

export const moonPc: Port = {
  schema: "port",
  id: "moon-pc",
  title: "Moon (PC)",
  game: "Moon",
  developers: ["vs-sr-dev"],
  publisher: "Mastiff",
  originalYear: 2009,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/vs-sr-dev/pc-moon"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo DS"],
  summary: "Moon is a 2009 first-person shooter video game developed by Renegade Kid for the Nintendo DS. It was originally released in North America on January 13, 2009 by Mastiff and in Europe on June 3, 2009 by Gamebridge. An episodic remake and expansion titled Moon Chronicles was released by Renegade Kid for the Nintendo 3DS in 2014.",
  summaryEs: "Moon Cresta es un videojuego matamarcianos creado en 1980 por la empresa japonesa Nichibutsu.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_DS/master/Named_Snaps/Moon%20(USA).png",
      alt: "Moon gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%20DS/Named_Boxarts/Moon%20(USA).png",
    alt: "Moon (box art)",
    credit: "libretro",
  },
  notes: "Moon (Mastiff, 2009) running on Windows through static recompilation. You need your own copy of the game.",
  notesEs: "Moon (Mastiff, 2009) en Windows mediante recompilación estática. Necesitas tu propia copia del juego.",
};
