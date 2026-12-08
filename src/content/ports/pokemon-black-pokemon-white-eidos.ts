import type { Port } from "@/lib/ports/schema";

export const pokemonBlackPokemonWhiteEidos: Port = {
  schema: "port",
  id: "pokemon-black-pokemon-white-eidos",
  title: "Pokémon Black / Pokémon White (Eidos)",
  game: "Pokémon Black and White",
  developers: ["Project-Holon"],
  publisher: "Nintendo",
  originalYear: 2010,
  portType: "decompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.2.9", date: "2026-12-06" },
  sources: ["https://github.com/Project-Holon/eidos"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Nintendo DS"],
  summary:
    "Pokémon Black and White is a 2010 role-playing video game published by Nintendo for Nintendo DS.",
  summaryEs: "Pokémon Black and White es un videojuego de rol de 2010 publicado por Nintendo para Nintendo DS.",
  notes: "Fan-made decompilation of Pokémon Black and White. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: descompilación de Pokémon Black and White. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/pokemon-black-and-white.svg",
    alt: "Pokémon Black and White (generated cover)",
    credit: "OpenPortsGames",
  },
};
