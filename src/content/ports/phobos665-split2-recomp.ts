import type { Port } from "@/lib/ports/schema";

export const phobos665Split2Recomp: Port = {
  schema: "port",
  id: "phobos665-split2-recomp",
  title: "TimeSplitters 2",
  game: "TimeSplitters 2",
  developers: ["phobos665"],
  publisher: "Eidos Interactive",
  originalYear: 2002,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.3", date: "2026-10-20" },
  sources: ["https://github.com/phobos665/split2-recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Xbox"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/phobos665/split2-recomp/releases/download/v0.5.2/split2-v0.5.2-windows-x86_64.zip",
      size: "150.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/TimeSplitters%202%20(USA).png",
      alt: "TimeSplitters 2 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/6/6b/Timesplitters2.JPG",
    alt: "TimeSplitters 2 (box art)",
    credit: "Wikipedia",
  },
  summary: "TimeSplitters 2 is a first-person shooter video game, developed by Free Radical Design, published by Eidos Interactive, and released in October 2002 for PlayStation 2, Xbox and GameCube. The game's story focuses on the efforts of a space marine who seeks to recover powerful time crystals from a race of alien mutants called TimeSplitters, which leads them to taking on the form of an individual dealing with their own problems across different time periods between the 19th and 25th century.",
  summaryEs: "TimeSplitters 2 es la segunda entrega de la saga TimeSplitters, dándole a la saga un tremendo cambio respecto a su antecesor, TimeSplitters. Su sucesor fue TimeSplitters Future Perfect. Este videojuego, lanzado en 2002 continúa con la acción directa a la que incitaba TimeSplitters pero mejorada en diversos aspectos:- Los gráficos mejoraban y aparecián escenas de video en consecuencia. - El listado de niveles y personajes aumentaba conservando antiguos y creando nuevos. - Los modos de juego también aumentaban dándole al juego multijugador más posibilidades.",
  notes: "TimeSplitters 2: static recompilation by phobos665 for Windows. Bring your own copy of the game.",
  notesEs: "TimeSplitters 2: recompilación estática de phobos665 para Windows. Aporta tu propia copia del juego.",
};
