import type { Port } from "@/lib/ports/schema";

export const moonPearl: Port = {
  schema: "port",
  id: "moon-pearl",
  title: "Moon Pearl",
  game: "The Legend of Zelda: A Link to the Past",
  developers: ["DoutorRaposo"],
  publisher: "Nintendo",
  originalYear: 1991,
  portType: "reimplementation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "1.0.0", date: "2026-10-07" },
  sources: ["https://github.com/DoutorRaposo/moonpearl"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Super Nintendo"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/DoutorRaposo/moonpearl/releases/download/v1.0.0/moonpearl-1.0.0.apk",
      size: "10.6 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/DoutorRaposo/moonpearl/HEAD/docs/screenshots/demo.webp",
      alt: "The Legend of Zelda: A Link to the Past port screenshot",
      credit: "DoutorRaposo/moonpearl",
    },
    {
      src: "https://raw.githubusercontent.com/DoutorRaposo/moonpearl/HEAD/docs/screenshots/game.webp",
      alt: "The Legend of Zelda: A Link to the Past port screenshot",
      credit: "DoutorRaposo/moonpearl",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/2/21/The_Legend_of_Zelda_A_Link_to_the_Past_SNES_Game_Cover.jpg",
    alt: "The Legend of Zelda: A Link to the Past (box art)",
    credit: "Wikipedia",
  },
  summary: "The Legend of Zelda: A Link to the Past is a 1991 action-adventure game developed and published by Nintendo for the Super Nintendo Entertainment System (SNES). It is the third game in The Legend of Zelda series, following Zelda II: The Adventure of Link (1987). It was released in Japan in 1991, and in North America and Europe in 1992.",
  summaryEs: "The Legend of Zelda: A Link to the Past, conocido en Japón como Zelda no Densetsu: Kamigami no Triforce , también conocido como Zelda 3 y Zelda III, es un juego de acción y aventuras desarrollado y publicado por Nintendo para la consola Super Nintendo Entertainment System y años después a la Game Boy Advance junto a The Legend of Zelda: Four Swords, siendo lanzado el 3 de diciembre del 2002, siendo la tercera entrega de la saga de videojuegos The Legend of Zelda.",
  notes: "The Legend of Zelda: A Link to the Past (Nintendo, 1991) for Android (reimplementation). Latest release: v1.0.0. Needs your own copy of the game (Legend of Zelda, The - A Link to the Past (USA).sfc).",
  notesEs: "The Legend of Zelda: A Link to the Past (Nintendo, 1991) para Android (reimplementación). Última release: v1.0.0. Necesita tu propia copia del juego.",
};
