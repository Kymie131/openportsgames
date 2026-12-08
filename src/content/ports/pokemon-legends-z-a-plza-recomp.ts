import type { Port } from "@/lib/ports/schema";

export const pokemonLegendsZAPlzaRecomp: Port = {
  schema: "port",
  id: "pokemon-legends-z-a-plza-recomp",
  title: "Pokémon Legends: Z-A (PLZA-Recomp)",
  game: "Pokémon Legends: Z-A",
  developers: ["linuxopt"],
  publisher: "Nintendo",
  originalYear: 2025,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["linux"],
  status: "beta",
  release: { version: "1.1.0-rc8-appimage", date: "2026-11-20" },
  sources: ["https://github.com/linuxopt/plza-recomp"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Nintendo Switch"],
  summary:
    "Pokémon Legends: Z-A is a 2025 role-playing video game published by Nintendo for Nintendo Switch.",
  summaryEs: "Pokémon Legends: Z-A es un videojuego de rol de 2025 publicado por Nintendo para Nintendo Switch.",
  notes: "Fan-made recompilation of Pokémon Legends: Z-A. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Pokémon Legends: Z-A. Requiere tu propia copia del juego.",
  cover: {
    src: "https://openportsgames.com/covers/generated/pokemon-legends-z-a.svg",
    alt: "Pokémon Legends: Z-A (generated cover)",
    credit: "OpenPortsGames",
  },
};
