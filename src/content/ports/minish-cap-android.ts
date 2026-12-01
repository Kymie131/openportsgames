import type { Port } from "@/lib/ports/schema";

export const minishCapAndroid: Port = {
  schema: "port",
  id: "minish-cap-android",
  title: "Minish Cap (Android, dual screen)",
  game: "The Legend of Zelda: The Minish Cap",
  developers: ["samyost1"],
  publisher: "Nintendo",
  originalYear: 2004,
  portType: "source-port",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "1.2", date: "2026-08-19" },
  sources: ["https://github.com/samyost1/tmc-android"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Game Boy Advance"],
  related: ["project-picori","minish-cap"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/samyost1/tmc-android/releases/download/v1.2/tmc-dual-screen-v1.2.apk",
      size: "27.2 MB",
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
  notes: "Minish Cap dual-screen mod for the AYN Thor, with a bottom-screen map, quest status and touch inventory decoded from the game. Latest release: v1.2.",
  notesEs: "Mod de doble pantalla de Minish Cap para la AYN Thor, con mapa, estado de misiones e inventario táctil decodificados del juego. Última release: v1.2.",
};
