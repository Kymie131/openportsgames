import type { Port } from "@/lib/ports/schema";

export const timesplitters2Recomp: Port = {
  schema: "port",
  id: "timesplitters-2-recomp",
  title: "TimeSplitters 2 Recompiled",
  game: "TimeSplitters 2",
  developers: ["PortsDR"],
  publisher: "Eidos Interactive",
  originalYear: 2002,
  portType: "recompilation",
  genre: "shooter",
  openSource: false,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://portsdr.com/"],
  license: { spdx: "NOASSERTION", note: "no public repository or license" },
  verified: false,
  sourceIsIndex: true,
  originalSystems: ["PlayStation 2"],
  summary: "TimeSplitters 2 is a first-person shooter video game, developed by Free Radical Design, published by Eidos Interactive, and released in October 2002 for PlayStation 2, Xbox and GameCube. The game's story focuses on the efforts of a space marine who seeks to recover powerful time crystals from a race of alien mutants called TimeSplitters, which leads them to taking on the form of an individual dealing with their own problems across different time periods between the 19th and 25th century.",
  summaryEs: "TimeSplitters 2 es la segunda entrega de la saga TimeSplitters, dándole a la saga un tremendo cambio respecto a su antecesor, TimeSplitters. Su sucesor fue TimeSplitters Future Perfect. Este videojuego, lanzado en 2002 continúa con la acción directa a la que incitaba TimeSplitters pero mejorada en diversos aspectos:- Los gráficos mejoraban y aparecián escenas de video en consecuencia. - El listado de niveles y personajes aumentaba conservando antiguos y creando nuevos. - Los modos de juego también aumentaban dándole al juego multijugador más posibilidades.",
  notes: "Community entry from PortsDR. No repository is public; the game is not included.",
  notesEs: "Entrada comunitaria de PortsDR. No hay repositorio público; el juego no se incluye.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/TimeSplitters%202%20(USA).png",
      alt: "TimeSplitters 2 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/6/6b/Timesplitters2.JPG",
    alt: "TimeSplitters 2 (box art)",
    credit: "Wikipedia",
  },
};
