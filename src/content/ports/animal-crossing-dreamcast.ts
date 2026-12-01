import type { Port } from "@/lib/ports/schema";

export const animalCrossingDreamcast: Port = {
  schema: "port",
  id: "animal-crossing-dreamcast",
  title: "Animal Crossing (Dreamcast)",
  game: "Animal Crossing",
  developers: ["TechProGabe"],
  publisher: "Nintendo",
  originalYear: 2001,
  portType: "recompilation",
  genre: "simulation",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["dreamcast"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/TechProGabe/OpenCrossing-Dreamcast"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["GameCube"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/Animal%20Crossing%20(USA).png",
      alt: "Animal Crossing gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20GameCube/Named_Boxarts/Animal%20Crossing%20(USA).png",
    alt: "Animal Crossing (box art)",
    credit: "Box art",
  },
  summary: "Animal Crossing, known in Japan as Dōbutsu no Mori, is a social simulation game developed and published by Nintendo. It was first released in 2001 for the Nintendo 64 in Japan, followed by an enhanced port for the GameCube. The GameCube version was localized for North America, Australia, and Europe between 2002 and 2004. It is the first game in the Animal Crossing series.",
  summaryEs: "Animal Crossing, conocido en Japón como Dōbutsu no Mori en Japón, es un videojuego de simulador de vida desarrollado y publicado por Nintendo para la videoconsola Nintendo GameCube en el año 2001.",
  notes: "Animal Crossing (Nintendo, 2001) running on dreamcast through static recompilation. You need your own copy of the game.",
  notesEs: "Animal Crossing (Nintendo, 2001) en dreamcast mediante recompilación estática. Necesitas tu propia copia del juego.",
};
