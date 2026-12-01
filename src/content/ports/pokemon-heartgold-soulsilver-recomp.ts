import type { Port } from "@/lib/ports/schema";

export const pokemonHeartgoldSoulsilverRecomp: Port = {
  schema: "port",
  id: "pokemon-heartgold-soulsilver-recomp",
  title: "Pokémon HeartGold & SoulSilver Recomp",
  game: "Pokémon HeartGold and SoulSilver",
  developers: ["ClickingMaster"],
  publisher: "Nintendo",
  originalYear: 2009,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "stable",
  release: { version: "0.4.2", date: "2026-10-18" },
  sources: ["https://github.com/ClickingMaster/ssrecomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-21",
  originalSystems: ["Nintendo DS"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/ClickingMaster/ssrecomp/releases/download/v0.4.2/ssrecomp-setup-windows-x86_64.exe",
      size: "16.4 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/ClickingMaster/ssrecomp/HEAD/docs/screenshots/battle-commands.png",
      alt: "Pokémon HeartGold and SoulSilver port screenshot",
      credit: "ClickingMaster/ssrecomp",
    },
    {
      src: "https://raw.githubusercontent.com/ClickingMaster/ssrecomp/HEAD/docs/screenshots/battle-moves.png",
      alt: "Pokémon HeartGold and SoulSilver port screenshot",
      credit: "ClickingMaster/ssrecomp",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/c/cb/PokemonHGSSBox.jpg",
    alt: "Pokémon HeartGold and SoulSilver (box art)",
    credit: "Wikipedia",
  },
  summary: "Pokémon HeartGold Version and Pokémon SoulSilver Version are 2009 remakes of the 1999 Game Boy Color role-playing video games Pokémon Gold and Silver, also including features from Pokémon Crystal. The games are part of the fourth generation of the Pokémon video game series, developed by Game Freak and published by The Pokémon Company and Nintendo for the Nintendo DS. In commemoration of the 10th anniversary of Gold and Silver, the games were released in Japan on September 12, 2009, and were later released in other regions during March 2010.",
  summaryEs: "Pokémon Edición Oro HeartGold & Edición Plata SoulSilver, conocidos en Japón como Pocket Monsters HeartGold & SoulSilver , son los títulos de dos videojuegos para la videoconsola portátil Nintendo DS. Ambos fueron lanzados en septiembre de 2009 en Japón, y en marzo de 2010 en Europa y América. Se trata de unos remakes en conmemoración al décimo aniversario del lanzamiento de las versiones Pokémon Oro y Plata de 1999, que fueron lanzadas para la consola Game Boy Color.",
  notes: "Native Windows recompilation of Pokémon HeartGold and SoulSilver with a single-screen interface. Requires your own dump of the Nintendo DS games.",
  notesEs: "Recompilación nativa para Windows de Pokémon HeartGold y SoulSilver con interfaz de pantalla única. Requiere tu propio volcado de los juegos de Nintendo DS.",
};
