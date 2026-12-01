import type { Port } from "@/lib/ports/schema";

export const animalCrossingAnbernicHandhelds: Port = {
  schema: "port",
  id: "animal-crossing-anbernic-handhelds",
  title: "Animal Crossing (Anbernic handhelds)",
  game: "Animal Crossing",
  developers: ["TechProGabe"],
  publisher: "Nintendo",
  originalYear: 2001,
  portType: "recompilation",
  genre: "simulation",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["linux"],
  status: "beta",
  release: { version: "0.6.0", date: "2026-10-24" },
  sources: ["https://github.com/TechProGabe/OpenCrossing-Anbernic"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["GameCube"],
  downloads: [
    {
      label: "Linux",
      url: "https://github.com/TechProGabe/OpenCrossing-Anbernic/releases/download/v0.6.0/opencrossing-anbernic-v0.6.0-armhf.zip",
      size: "3.7 MB",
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
  notes: "Animal Crossing (Nintendo, 2001) running on Linux through static recompilation. Latest release: v0.5.0. You need your own copy of the game.",
  notesEs: "Animal Crossing (Nintendo, 2001) en Linux mediante recompilación estática. Última release: v0.5.0. Necesitas tu propia copia del juego.",
};
