import type { Port } from "@/lib/ports/schema";

export const granTurismo4Pc: Port = {
  schema: "port",
  id: "gran-turismo-4-pc",
  title: "Gran Turismo 4 (PC)",
  game: "Gran Turismo 4",
  developers: ["gustavocanepa"],
  publisher: "Polyphony Digital",
  originalYear: 2004,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/gustavocanepa/gt4-native"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 2"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/Gran%20Turismo%204%20(USA)%20(v2.00).png",
      alt: "Gran Turismo 4 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/0/06/Gran_Turismo_4.jpg",
    alt: "Gran Turismo 4 (box art)",
    credit: "Wikipedia",
  },
  summary: "Gran Turismo 4 is a 2004 sim racing video game developed by Polyphony Digital and published by Sony Computer Entertainment for the PlayStation 2. It is the fourth main installment and the sixth overall in the Gran Turismo series. It was released on December 28, 2004, in Japan and Hong Kong, February 22, 2005, in North America, and March 9, 2005, in Europe, and has since been re-issued under Sony's Greatest Hits brand.",
  summaryEs: "Gran Turismo 4 es un videojuego para la consola PlayStation 2. Fue comercializado el 7 de septiembre de 2004 en Japón y Hong Kong (NTSC-J), el 20 de octubre de 2004 en los Estados Unidos (NTSC-U/C) y el 9 de junio de 2005 en Europa (PAL). Después de haber retrasado su lanzamiento un año y medio y haber quitado su modo en línea, Gran Turismo 4 fue uno de los juegos más esperados del 2005, y vendió un millón de copias en su primera semana de ventas en Japón.",
  notes: "Gran Turismo 4 (Polyphony Digital, 2004) running on Windows through static recompilation. You need your own copy of the game.",
  notesEs: "Gran Turismo 4 (Polyphony Digital, 2004) en Windows mediante recompilación estática. Necesitas tu propia copia del juego.",
};
