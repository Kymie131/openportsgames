import type { Port } from "@/lib/ports/schema";

export const recompCodeStreetRecompV3: Port = {
  schema: "port",
  id: "recomp-code-street-recomp-v3",
  title: "NBA Street V3",
  game: "NBA Street V3",
  developers: ["recomp-code"],
  publisher: "EA Sports Big",
  originalYear: 2005,
  portType: "recompilation",
  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.4.1", date: "2026-10-20" },
  sources: ["https://github.com/recomp-code/street-recomp-v3"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Nintendo GameCube"],
  summary: "NBA Street V3 is a 2005 basketball video game developed by EA Canada and published by Electronic Arts under the EA Sports BIG label for the GameCube, PlayStation 2, and Xbox. It is the third installment in the NBA Street series. The game was later ported to the PlayStation Portable under the title NBA Street Showdown. Baron Davis of the New Orleans Pelicans is featured on the cover.",
  summaryEs: "NBA Street V3 es un videojuego creado por EA Sports BIG de la serie de videojuegos de NBA Street. El juego fue lanzado en el año de 2005 para las videoconsolas GameCube, Xbox y PlayStation 2. En este juego no salen tantas leyendas como en la versión anterior pero tiene mejores gráficos y mejor jugabilidad.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/recomp-code/street-recomp-v3/releases/download/v1.4.1/NBAStreetV3-PC-1.4.1.zip",
      size: "17.5 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/recomp-code/street-recomp-v3/HEAD/docs/screenshots/court.jpg",
      alt: "NBA Street V3 port screenshot",
      credit: "recomp-code/street-recomp-v3",
    },
    {
      src: "https://raw.githubusercontent.com/recomp-code/street-recomp-v3/HEAD/docs/screenshots/loading.jpg",
      alt: "NBA Street V3 port screenshot",
      credit: "recomp-code/street-recomp-v3",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Boxarts/NBA%20Street%20V3%20(USA).png",
    alt: "NBA Street V3 (box art)",
    credit: "libretro",
  },
  notes: "NBA Street V3: static recompilation by recomp-code for Windows. Bring your own copy of the game.",
  notesEs: "NBA Street V3: recompilación estática de recomp-code para Windows. Aporta tu propia copia del juego.",
};
