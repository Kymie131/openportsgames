import type { Port } from "@/lib/ports/schema";

export const mcdonaldSTreasureLandAdventurePc: Port = {
  schema: "port",
  id: "mcdonald-s-treasure-land-adventure-pc",
  title: "McDonald's Treasure Land Adventure (PC)",
  game: "McDonald's Treasure Land Adventure",
  developers: ["elfhuo-Github"],
  publisher: "Sega",
  originalYear: 1993,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/elfhuo-Github/McDonaldsTreasureLandRecomp"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Sega Mega Drive / Genesis"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sega_-_Mega_Drive_-_Genesis/master/Named_Snaps/McDonald's%20Treasure%20Land%20Adventure%20(USA).png",
      alt: "McDonald's Treasure Land Adventure gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/5/5b/McDonald%27s_Treasure_Land_Adventure_Sega_Genesis.jpg",
    alt: "McDonald's Treasure Land Adventure (box art)",
    credit: "Wikipedia",
  },
  summary: "McDonald's Treasure Land Adventure is a 1993 platform game developed by Treasure and published by Sega for the Sega Genesis. Based on the McDonald's fast food restaurant chain, specifically its McDonaldland marketing campaign, players control Ronald McDonald in his efforts to retrieve the missing pieces of a map that lead to the location of a buried treasure from a group of villains. Ronald can defeat enemies by using a magic attack and can latch onto hooks with his scarf to reach higher platforms.",
  summaryEs: "McDonald's Treasure Land Adventure es un videojuego de plataformas desarrollado por Treasure y publicado por Sega para la Mega Drive. Basado en la cadena de restaurantes de comida rápida McDonald's, concretamente en su campaña de mercadotecnia McDonaldland, los jugadores controlan a Ronald McDonald en su intento por recuperar de un grupo de villanos las piezas perdidas de un mapa que conducen a la ubicación de un tesoro enterrado. Puede derrotar a los enemigos al utilizar un ataque mágico y logra engancharse a ganchos con su bufanda para alcanzar plataformas más altas.",
  notes: "McDonald's Treasure Land Adventure (Sega, 1993) running on Windows through static recompilation. You need your own copy of the game.",
  notesEs: "McDonald's Treasure Land Adventure (Sega, 1993) en Windows mediante recompilación estática. Necesitas tu propia copia del juego.",
};
