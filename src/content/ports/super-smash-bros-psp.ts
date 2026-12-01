import type { Port } from "@/lib/ports/schema";

export const superSmashBrosPsp: Port = {
  schema: "port",
  id: "super-smash-bros-psp",
  title: "Super Smash Bros. (PSP)",
  game: "Super Smash Bros.",
  developers: ["ItsNoHax"],
  publisher: "Nintendo",
  originalYear: 1999,
  portType: "source-port",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["psp"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/ItsNoHax/SSB64PSP"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Super%20Smash%20Bros.%20(USA).png",
      alt: "Super Smash Bros. gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Nintendo%2064/Named_Boxarts/Super%20Smash%20Bros.%20(USA).png",
    alt: "Super Smash Bros. (box art)",
    credit: "Box art",
  },
  summary: "Super Smash Bros. is a series of platform fighting video games published by Nintendo. Created by Masahiro Sakurai, the Super Smash Bros. series is a crossover featuring many characters from other video game series created by Nintendo and other developers. Its gameplay is distinct from traditional fighting games, with players aiming to knock each other off stages after accumulating damage with numerous attacks. The games have also featured a variety of side modes, including single-player story modes.",
  summaryEs: "Super Smash Bros. es una serie de videojuegos de lucha, creada por Masahiro Sakurai, quien dirigió todos los juegos, y distribuida por Nintendo, el cual presenta personajes invitados de franquicias establecidas en Nintendo y otras compañías de videojuegos y ha vendido en total más de 71 millones de unidades. La serie es conocida por su objetivo de jugabilidad único, que difiere de los juegos de pelea tradicionales, en donde el objetivo es aumentar contadores de daño y derribar a los oponentes del escenario en lugar de agotar las barras de salud.",
  notes: "Super Smash Bros. (Nintendo, 1999) running on PlayStation Portable through source port. You need your own copy of the game.",
  notesEs: "Super Smash Bros. (Nintendo, 1999) en PlayStation Portable mediante port de código. Necesitas tu propia copia del juego.",
};
