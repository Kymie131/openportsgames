import type { Port } from "@/lib/ports/schema";

export const pokemonRedBlue3dsGen1recomp: Port = {
  schema: "port",
  id: "pokemon-red-blue-3ds-gen1recomp",
  title: "Pokemon Red & Blue (3DS, Gen1Recomp)",
  game: "Pokemon Red",
  developers: ["cohako"],
  publisher: "Nintendo",
  originalYear: 1996,
  portType: "decompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["3ds"],
  status: "beta",
  release: { version: "0.0.1", date: "2026-09-26" },
  sources: ["https://github.com/cohako/gen1recomp-lua-native-3ds-port"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Game Boy"],
  downloads: [
    {
      label: "3ds",
      url: "https://github.com/cohako/gen1recomp-lua-native-3ds-port/releases/download/v0.0.1/gen1recomp-0.0.1-3ds.zip",
      size: "15.0 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy/master/Named_Boxarts/Pokemon%20-%20Red%20Version%20(USA,%20Europe)%20(SGB%20Enhanced).png",
    alt: "Pokemon Red (box art)",
    credit: "Box art",
  },
  summary: "Pokémon Red Version and Pokémon Blue Version are 1996 role-playing video games (RPGs) developed by Game Freak and published by Nintendo for the Game Boy. They are the first installments of the Pokémon video game series and were first released in Japan as Pocket Monsters Red and Pocket Monsters Green, followed by the special edition Pocket Monsters Blue later that year.",
  summaryEs: "Pokémon Red es un videojuego de rol publicado por Nintendo en 1996.",
  notes: "Pokemon Red (Nintendo, 1996) running on Nintendo 3DS through decompilation. Latest release: v0.0.1. You need your own copy of the game.",
  notesEs: "Pokemon Red (Nintendo, 1996) en Nintendo 3DS mediante decompilación. Última release: v0.0.1. Necesitas tu propia copia del juego.",
};
