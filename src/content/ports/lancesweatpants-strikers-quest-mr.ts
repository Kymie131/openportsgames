import type { Port } from "@/lib/ports/schema";

export const lancesweatpantsStrikersQuestMr: Port = {
  schema: "port",
  id: "lancesweatpants-strikers-quest-mr",
  title: "Super Mario Strikers (Quest 3 Strikers)",
  game: "Super Mario Strikers",
  developers: ["LanceSweatpants"],
  publisher: "Nintendo",
  originalYear: 2005,
  portType: "decompilation",
  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.1.13-alpha1", date: "2026-10-21" },
  sources: ["https://github.com/LanceSweatpants/Strikers-Quest-MR"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Nintendo GameCube"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/LanceSweatpants/Strikers-Quest-MR/releases/download/v0.1.18-alpha1/QuestStrikers-alpha1.18.apk",
      size: "219.6 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/LanceSweatpants/Strikers-Quest-MR/HEAD/smstrikers-port/extern/aurora/assets/screenshot.png",
      alt: "Super Mario Strikers port screenshot",
      credit: "LanceSweatpants/Strikers-Quest-MR",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/b/b3/Supermariostrikersbox.jpg",
    alt: "Super Mario Strikers (box art)",
    credit: "Wikipedia",
  },
  summary: "Super Mario Strikers, is a 2005 sports video game developed by Next Level Games and published by Nintendo for the GameCube. The game was released in Europe on November 18, 2005, North America on December 5, 2005, Japan on January 19, 2006, and Australia on April 6, 2006. The game's developers had worked on NHL Hitz Pro before development of Strikers, which served as an influence for the fast-paced and physical nature of the game. This was also the last Mario game to be released on the GameCube in Japan and North America.",
  summaryEs: "Super Mario Strikers , conocido como Mario Smash Football en Europa y Australia, es un videojuego de fútbol sala desarrollado por Next Level Games para la consola Nintendo GameCube. El juego fue inicialmente lanzado para Europa y Estados Unidos a finales de 2005, y en Japón y Australia a inicios de 2006. La secuela del juego, titulada como Mario Strikers: Charged Football, fue también desarrollada por Next Level Games, pero para la consola Wii.",
  notes: "Super Mario Strikers: decompilation by LanceSweatpants for Windows. Bring your own copy of the game.",
  notesEs: "Super Mario Strikers: decompilación de LanceSweatpants para Windows. Aporta tu propia copia del juego.",
};
