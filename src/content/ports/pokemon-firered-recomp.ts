import type { Port } from "@/lib/ports/schema";

export const pokemonFireredRecomp: Port = {
  schema: "port",
  id: "pokemon-firered-recomp",
  title: "Pokémon FireRed Recompiled",
  game: "Pokémon FireRed",
  developers: ["mstan"],
  publisher: "Nintendo",
  originalYear: 2004,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.0.8", date: "2026-11-01" },
  sources: ["https://github.com/mstan/FireRedLeafGreenRecomp"],
  license: { spdx: "PolyForm-Noncommercial-1.0.0", note: "PolyForm Noncommercial 1.0.0" },
  verified: false,
  originalSystems: ["Game Boy Advance"],
  summary: "Pokémon FireRed Version and Pokémon LeafGreen Version are 2004 remakes of the 1996 role-playing video games Pokémon Red and Green. They were developed by Game Freak and published by The Pokémon Company and Nintendo for the Game Boy Advance. FireRed and LeafGreen were first released in Japan in January 2004 and was released in the same year as FireRed and LeafGreen versions in North America and Europe in September and October 2004, respectively.",
  summaryEs: "Pokemon FireRed es un videojuego de rol publicado por Nintendo en 2004.",
  notes:
    "Static recompilation of Pokémon FireRed (GBA) with the gbarecomp framework. It requires the game itself.",
  notesEs:
    "Recompilación estática de Pokémon FireRed (GBA) con el framework gbarecomp. Requiere el propio juego.",
  downloads: [
    {
      label: "Windows x64",
      url: "https://github.com/mstan/FireRedLeafGreenRecomp/releases/download/v0.0.8/FireRedRecomp-windows-x64-v0.0.8.zip",
      size: "61.0 MB",
    },
    {
      label: "Windows x64",
      url: "https://github.com/mstan/FireRedLeafGreenRecomp/releases/download/v0.0.8/LeafGreenRecomp-windows-x64-v0.0.8.zip",
      size: "61.0 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Boxarts/Pokemon%20-%20FireRed%20Version%20(USA).png",
    alt: "Pokémon FireRed (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Snaps/Pokemon%20-%20FireRed%20Version%20(USA).png",
      alt: "Pokémon FireRed (screenshot)",
      credit: "Libretro",
    },
  ],
};
