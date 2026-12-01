import type { Port } from "@/lib/ports/schema";

export const PokeparkWiiPikachusAdventure: Port = {
  schema: "port",
  id: "pokepark-wii-pikachus-adventure",
  title: "Pokepark Wii: Pikachu's Adventure",
  game: "Pokepark Wii: Pikachu's Adventure",
  developers: ["SephDB"],
  publisher: "Nintendo",
  originalYear: 2009,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/SephDB/pokepark-wii-decomp"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Wii"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii/master/Named_Snaps/PokePark%20Wii_%20Pikachu's%20Adventure%20(USA).png",
      alt: "Pokepark Wii: Pikachu's Adventure gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Wii/Named_Boxarts/PokePark%20Wii%20-%20Pikachu's%20Adventure%20(Europe)%20(En,Fr,De,Es,It).png",
    alt: "Pokepark Wii: Pikachu's Adventure (box art)",
    credit: "Box art",
  },
  summary: "PokéPark Wii: Pikachu's Adventure is a spin-off video game in the Pokémon series for the Wii, developed by Creatures Inc. and published by The Pokémon Company and Nintendo. It was released on December 5, 2009, in Japan, on July 9, 2010, in Europe, on September 23, 2010, in Australia, and on November 1, 2010, in North America. It was re-released on the Wii U's eShop service in Europe and Australia on July 16, 2015.",
  summaryEs: "PokéPark Wii: Pikachu's Adventure es un videojuego spin-off de la serie Pokémon para Wii, desarrollado por Creatures Inc. y publicado por The Pokémon Company y distribuido por Nintendo. Fue lanzado el 5 de diciembre de 2009, en Japón, el 9 de julio de 2010, en Europa, el 23 de septiembre de 2010, en Australia, y el 1 de noviembre de 2010, en América del Norte.",
  notes: "Decompilation of Pokepark Wii: Pikachu's Adventure (Wii).",
  notesEs: "Decompilación de Pokepark Wii: Pikachu's Adventure (Wii).",
};
