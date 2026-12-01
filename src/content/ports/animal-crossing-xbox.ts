import type { Port } from "@/lib/ports/schema";

export const animalCrossingXbox: Port = {
  schema: "port",
  id: "animal-crossing-xbox",
  title: "Animal Crossing (Xbox)",
  game: "Animal Crossing",
  developers: ["TechProGabe"],
  publisher: "Nintendo",
  originalYear: 2001,
  portType: "recompilation",
  genre: "simulation",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["xbox"],
  status: "beta",
  release: { version: "1.2", date: "2026-10-30" },
  sources: ["https://github.com/TechProGabe/OpenCrossing-Xbox"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["GameCube"],
  downloads: [
    {
      label: "Xbox",
      url: "https://github.com/TechProGabe/OpenCrossing-Xbox/releases/download/v1.2/OpenCrossing-Xbox-v1.2.zip",
      size: "3.0 MB",
    },
  ],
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
  notes: "Animal Crossing (Nintendo, 2001) running on xbox through static recompilation. Latest release: v1.1. You need your own copy of the game.",
  notesEs: "Animal Crossing (Nintendo, 2001) en xbox mediante recompilación estática. Última release: v1.1. Necesitas tu propia copia del juego.",
};
