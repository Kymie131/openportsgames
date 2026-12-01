import type { Port } from "@/lib/ports/schema";

export const mstanMinishcaprecomp: Port = {
  schema: "port",
  id: "mstan-minishcaprecomp",
  title: "The Legend of Zelda: The Minish Cap (mstan)",
  game: "The Legend of Zelda: The Minish Cap",
  developers: ["mstan"],
  publisher: "Nintendo",
  originalYear: 2004,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.0.6", date: "2026-10-18" },
  sources: ["https://github.com/mstan/MinishCapRecomp"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Game Boy Advance"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/mstan/MinishCapRecomp/releases/download/v0.0.8/MinishCapRecomp-windows-x64-v0.0.8.zip",
      size: "30.0 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Snaps/Legend%20of%20Zelda%2C%20The%20-%20The%20Minish%20Cap%20(USA).png",
      alt: "The Legend of Zelda: The Minish Cap gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/0/0a/TLOZ-_Minish_Cap_NA_Box_art.png",
    alt: "The Legend of Zelda: The Minish Cap (box art)",
    credit: "Wikipedia",
  },
  summary: "The Legend of Zelda: The Minish Cap is a 2004 action-adventure game developed by Capcom and Flagship and published by Nintendo for the Game Boy Advance. The twelfth entry in The Legend of Zelda series, The Minish Cap was released for the Game Boy Advance in Japan and Europe in 2004 and in North America and Australia the following year.",
  summaryEs: "The Legend of Zelda: The Minish Cap, conocido en Japón como Zelda no Densetsu: Fushigi no Bōshi , es el duodécimo videojuego de la saga The Legend of Zelda, desarrollado por Flagship bajo la supervisión de Nintendo. The Minish Cap es el primer título original de la saga para consola portátil tras la reedición de The Legend of Zelda: A Link to the Past junto con el primer Zelda multijugador, The Legend of Zelda: Four Swords. El juego llegó a Game Boy Advance en noviembre de 2004 en Japón y Europa, y a principios de 2005 en Estados Unidos y Australia.",
  notes: "The Legend of Zelda: The Minish Cap: static recompilation by mstan for Windows. Bring your own copy of the game.",
  notesEs: "The Legend of Zelda: The Minish Cap: recompilación estática de mstan para Windows. Aporta tu propia copia del juego.",
};
