import type { Port } from "@/lib/ports/schema";

export const minishCap: Port = {
  schema: "port",
  id: "minish-cap",
  title: "The Minish Cap Decompilation",
  game: "The Legend of Zelda: The Minish Cap",
  developers: ["Capcom", "Flagship"],
  publisher: "Nintendo",
  originalYear: 2004,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/zeldaret/tmc"],
  website: "https://zeldaret.github.io/tmc/",
  license: {
    spdx: "NOASSERTION",
    note: "no SPDX license in the repository",
  },
  verified: false,
  wip: true,
  originalSystems: ["Game Boy Advance"],
  summary: "The Legend of Zelda: The Minish Cap is a 2004 action-adventure game developed by Capcom and Flagship and published by Nintendo for the Game Boy Advance. The twelfth entry in The Legend of Zelda series, The Minish Cap was released for the Game Boy Advance in Japan and Europe in 2004 and in North America and Australia the following year.",
  summaryEs: "The Legend of Zelda: The Minish Cap, conocido en Japón como Zelda no Densetsu: Fushigi no Bōshi , es el duodécimo videojuego de la saga The Legend of Zelda, desarrollado por Flagship bajo la supervisión de Nintendo. The Minish Cap es el primer título original de la saga para consola portátil tras la reedición de The Legend of Zelda: A Link to the Past junto con el primer Zelda multijugador, The Legend of Zelda: Four Swords. El juego llegó a Game Boy Advance en noviembre de 2004 en Japón y Europa, y a principios de 2005 en Estados Unidos y Australia.",
  notes:
    "Decompilation of The Legend of Zelda: The Minish Cap (Game Boy Advance) by the Zelda Recompilation project. Active research codebase with no tagged releases; a playable native build is not yet distributed. Requires game files from a copy you own.",
  notesEs:
    "Decompilación de The Legend of Zelda: The Minish Cap (Game Boy Advance) por el proyecto Zelda Recompilation. Código de investigación activo sin releases etiquetadas; aún no se distribuye una build nativa jugable. Requiere archivos del juego de una copia que poseas.",
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Advance/Named_Boxarts/Legend%20of%20Zelda%2C%20The%20-%20The%20Minish%20Cap%20(USA)%20(Demo)%20(Kiosk).png",
    alt: "The Legend of Zelda: The Minish Cap (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Snaps/Legend%20of%20Zelda,%20The%20-%20The%20Minish%20Cap%20(USA)%20(Demo)%20(Kiosk).png",
      alt: "The Legend of Zelda: The Minish Cap (screenshot)",
      credit: "Libretro",
    },
  ],
};
