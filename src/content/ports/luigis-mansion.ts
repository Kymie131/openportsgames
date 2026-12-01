import type { Port } from "@/lib/ports/schema";

export const LuigisMansion: Port = {
  schema: "port",
  id: "luigis-mansion",
  title: "Luigi's Mansion",
  game: "Luigi's Mansion",
  developers: ["SomeJakeGuy"],
  publisher: "Nintendo",
  originalYear: 2001,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/SomeJakeGuy/lm-decomp"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo GameCube"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/Luigi's%20Mansion%20(USA).png",
      alt: "Luigi's Mansion gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/5/5e/Lmbox.jpg",
    alt: "Luigi's Mansion (box art)",
    credit: "Wikipedia",
  },
  summary: "Luigi's Mansion is a 2001 action-adventure game developed and published by Nintendo. The game was a launch title for the GameCube and was the first game in the Mario franchise to be released for the console; it was released in Japan on September 14, 2001, in North America on November 18, 2001, in Europe on May 3, 2002, and in Australia on May 17, 2002. It is the third video game in which Luigi is the main character instead of Mario, after Mario Is Missing! and Luigi's Hammer Toss.",
  summaryEs: "Luigi's Mansion, conocido como Luigi Mansion en Japón es un videojuego de acción y aventura de 2001 desarrollado y publicado por Nintendo. El juego fue un título de lanzamiento para GameCube y fue el primer juego de la franquicia de Mario en ser lanzado para la consola; fue lanzado en Japón el 14 de septiembre de 2001, en América del Norte el 18 de noviembre de 2001, en Europa el 3 de mayo de 2002 y en Australia el 17 de mayo de 2002. Es el tercer videojuego en el que Luigi es el protagonista en lugar de Mario, tras Mario Is Missing!",
  notes: "A decompilation of Luigi's Mansion brought to you by a bunch of clever folks.",
  notesEs: "Una decompilación de Luigi's Mansion creada por un grupo de personas habilidosas.",
};
