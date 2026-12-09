import type { Port } from "@/lib/ports/schema";

export const starFoxAdventuresRecomp: Port = {
  schema: "port",
  id: "star-fox-adventures-recomp",
  title: "FoxHollow",
  game: "Star Fox Adventures",
  developers: ["JackPriceBurns"],
  publisher: "Nintendo",
  originalYear: 2002,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/JackPriceBurns/foxhollow"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["GameCube"],
  summary: "Star Fox Adventures is a 2002 action-adventure game developed by Rare and published by Nintendo for the GameCube. The story is set eight years after the events of Star Fox 64, with players taking control of Fox McCloud, who is sent on a mission to visit the Dinosaur Planet in the Lylat System and prevent its destruction. Gameplay is divided between Adventure Mode, in which players explore environments while defeating enemies, solving puzzles, and collecting items, and Arwing Mode, which features rail shooter segments.",
  summaryEs: "Star Fox Adventures es un videojuego de acción en tercera persona desarrollado por Rare en el 2002 para la videoconsola GameCube, fue el último juego desarrollado por Rare para esta consola. Es la secuela del juego Star Fox 64 de Nintendo 64, y el predecesor del juego Star Fox: Assault de GameCube, pertenece a la saga de juegos de Star Fox. El nombre completo del juego es Star Fox Adventures: Dinosaur Planet y también es conocido por sus siglas SFA o SFA:DP.",
  notes:
    "Native source port of Star Fox Adventures (GameCube) built on the SFA decompilation and the Aurora engine. It requires your own game files.",
  notesEs:
    "Port nativo de código de Star Fox Adventures (GameCube), construido sobre la descompilación de SFA y el motor Aurora. Requiere tus propios archivos del juego.",
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Boxarts/Star%20Fox%20Adventures%20(Europe)%20(En,Fr,De,Es,It)%20(Rev%201).png",
    alt: "Star Fox Adventures (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/Star%20Fox%20Adventures%20(Europe)%20(En,Fr,De,Es,It)%20(Rev%201).png",
      alt: "Star Fox Adventures (screenshot)",
      credit: "Libretro",
    },
  ],
};
