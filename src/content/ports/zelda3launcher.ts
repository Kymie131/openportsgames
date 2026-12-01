import type { Port } from "@/lib/ports/schema";

export const zelda3launcher: Port = {
  schema: "port",
  id: "zelda3launcher",
  title: "Zelda3Launcher",
  game: "The Legend of Zelda: A Link to the Past",
  developers: ["Waterdish"],
  publisher: "Nintendo",
  originalYear: 1991,
  portType: "reimplementation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "1.0.1", date: "2023-08-22" },
  sources: ["https://github.com/Waterdish/zelda3-android"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Super Nintendo"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/Waterdish/zelda3-android/releases/download/v1.0.1/app-release.apk",
      size: "9.4 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Super_Nintendo_Entertainment_System/master/Named_Snaps/Legend%20of%20Zelda%2C%20The%20-%20A%20Link%20to%20the%20Past%20(USA).png",
      alt: "The Legend of Zelda: A Link to the Past gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/2/21/The_Legend_of_Zelda_A_Link_to_the_Past_SNES_Game_Cover.jpg",
    alt: "The Legend of Zelda: A Link to the Past (box art)",
    credit: "Wikipedia",
  },
  summary: "The Legend of Zelda: A Link to the Past is a 1991 action-adventure game developed and published by Nintendo for the Super Nintendo Entertainment System (SNES). It is the third game in The Legend of Zelda series, following Zelda II: The Adventure of Link (1987). It was released in Japan in 1991, and in North America and Europe in 1992.",
  summaryEs: "The Legend of Zelda: A Link to the Past, conocido en Japón como Zelda no Densetsu: Kamigami no Triforce , también conocido como Zelda 3 y Zelda III, es un juego de acción y aventuras desarrollado y publicado por Nintendo para la consola Super Nintendo Entertainment System y años después a la Game Boy Advance junto a The Legend of Zelda: Four Swords, siendo lanzado el 3 de diciembre del 2002, siendo la tercera entrega de la saga de videojuegos The Legend of Zelda.",
  notes: "The Legend of Zelda: A Link to the Past (Nintendo, 1991) for Android (reimplementation). Latest release: v1.0.1. Needs your own copy of the game (zelda3_assets.dat).",
  notesEs: "The Legend of Zelda: A Link to the Past (Nintendo, 1991) para Android (reimplementación). Última release: v1.0.1. Necesita tu propia copia del juego.",
};
