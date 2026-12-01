import type { Port } from "@/lib/ports/schema";

export const TheSims2: Port = {
  schema: "port",
  id: "the-sims-2",
  title: "The Sims 2",
  game: "The Sims 2",
  developers: ["natebag"],
  publisher: "Electronic Arts",
  originalYear: 2004,
  portType: "decompilation",
  genre: "simulation",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/natebag/Sims2DECOMP"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Xbox"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Sims%202%2C%20The%20(USA).png",
      alt: "The Sims 2 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/b/bd/The_sims_2.jpg",
    alt: "The Sims 2 (box art)",
    credit: "Wikipedia",
  },
  summary: "The Sims 2 is a 2004 social simulation video game developed by Maxis and published by Electronic Arts. It is the second major title in The Sims series, and is the sequel to The Sims. The game was released for Microsoft Windows on September 14, 2004, and a port for MacOS by Aspyr was released on June 17, 2005. Eight expansion packs and nine \"stuff packs\" were subsequently released between 2005 and 2008.",
  summaryEs: "Los Sims 2 es un videojuego de simulación social, parte de la serie Los Sims. Es la secuela del videojuego de simulación social Los Sims, publicada el 14 de septiembre de 2004, desarrollada por Maxis y distribuida por Electronic Arts. En este juego te da la posibilidad de construir desde una casa hasta un barrio vecinal.",
  notes: "Decompilation of The Sims 2.",
  notesEs: "Decompilación del videojuego The Sims 2.",
};
