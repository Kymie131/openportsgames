import type { Port } from "@/lib/ports/schema";

export const gearsOfWar2Hollow: Port = {
  schema: "port",
  id: "gears-of-war-2-hollow",
  title: "Gears of War 2: Hollow",
  game: "Gears of War 2",
  developers: ["xHeliosx"],
  publisher: "Microsoft Game Studios",
  originalYear: 2008,
  portType: "recompilation",
  genre: "shooter",
  openSource: false,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://www.moddb.com/mods/gears-of-war-2-hollow"],
  license: { spdx: "NOASSERTION", note: "no public repository or license" },
  verified: false,

  sourceDead: true,
  sourceVerified: false,
  originalSystems: ["Xbox 360"],
  warning:
    "This version was built from a leaked development build, not from your own copy of the game. Its legal situation differs from the rest of the catalog and it may be removed.",
  warningEs:
    "Esta versión se construyó a partir de una build de desarrollo filtrada, no de tu copia del juego. Su situación legal es distinta a la del resto del catálogo y puede ser retirada.",
  summary: "Gears of War 2 is a 2008 third-person shooter video game developed by Epic Games and published by Microsoft Game Studios for the Xbox 360. It is the second installment of the Gears of War series, with lead design by Cliff Bleszinski. The game was released in North America, Europe and Australia on November 7, 2008, and was released in Japan on July 30, 2009. The game expands technically on the previous game by using a modified Unreal Engine 3. The development team brought in comic book writer Joshua Ortega to help write the plot for the game.",
  summaryEs: "Gears of War 2 es un videojuego de disparos en tercera persona creado por la compañía desarrolladora Epic Games y anunciado por Microsoft para su distribución exclusiva para la videoconsola Xbox 360. Es la secuela del aclamado título Gears of War. El videojuego fue presentado por primera vez el 20 de febrero de 2008 por el programador y diseñador del proyecto, Cliff Bleszinski, durante la Conferencia de Desarrolladores de Videojuegos y fue lanzado al mercado el 8 de octubre de 2008, utilizando una versión mejorada del reconocido motor gráfico Unreal Engine 3.",
  notes:
    "Community PC build of Gears of War 2 assembled from a leaked development build, with mouse and keyboard support, a settings launcher and the full campaign. Its author treats it as a beta and it is not distributed through a public repository.",
  notesEs:
    "Build comunitaria para PC de Gears of War 2 montada a partir de una build de desarrollo filtrada, con soporte de ratón y teclado, un lanzador de ajustes y la campaña completa. Su autor la considera una beta y no se distribuye mediante un repositorio público.",
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/e/e0/Gears_of_War_2_Game_Cover.jpg",
    alt: "Gears of War 2 (box art)",
    credit: "Wikipedia",
  },
};
