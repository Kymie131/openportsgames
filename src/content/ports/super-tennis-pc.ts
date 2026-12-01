import type { Port } from "@/lib/ports/schema";

export const superTennisPc: Port = {
  schema: "port",
  id: "super-tennis-pc",
  title: "Super Tennis (PC)",
  game: "Super Tennis",
  developers: ["craigshaw"],
  publisher: "Nintendo",
  originalYear: 1985,
  portType: "recompilation",
  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/craigshaw/SuperTennisRecomp"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Super Nintendo"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/craigshaw/SuperTennisRecomp/HEAD/assets/screenshots/match-start.png",
      alt: "Super Tennis port screenshot",
      credit: "craigshaw/SuperTennisRecomp",
    },
    {
      src: "https://raw.githubusercontent.com/craigshaw/SuperTennisRecomp/HEAD/assets/screenshots/rally.png",
      alt: "Super Tennis port screenshot",
      credit: "craigshaw/SuperTennisRecomp",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/1/1d/SNES_Super_Tennis_cover_art.jpg",
    alt: "Super Tennis (box art)",
    credit: "Wikipedia",
  },
  summary: "Super Tennis is a 1985 tennis video game developed and published by Sega for the Master System. It was known in Japan as Great Tennis (グレートテニス). It was released as a Sega Card, and additionally as a cartridge in Europe.",
  summaryEs: "Super Tennis es un videojuego de deportes en 1985.",
  notes: "Super Tennis (Nintendo, 1991) running on Windows through static recompilation. You need your own copy of the game.",
  notesEs: "Super Tennis (Nintendo, 1991) en Windows mediante recompilación estática. Necesitas tu propia copia del juego.",
};
