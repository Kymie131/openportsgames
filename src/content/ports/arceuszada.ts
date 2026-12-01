import type { Port } from "@/lib/ports/schema";

export const arceuszada: Port = {
  schema: "port",
  id: "arceuszada",
  title: "Pokémon Legends: Arceus Recomp",
  game: "Pokémon Legends: Arceus",
  developers: ["CarlosExabyte"],
  publisher: "Nintendo",
  originalYear: 2022,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.2.2", date: "2026-11-28" },
  sources: ["https://github.com/CarlosExabyte/Arceuszada"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Nintendo Switch"],
  summary:
    "Pokémon Legends: Arceus is a 2022 action role-playing game developed by Game Freak and published by Nintendo for the Nintendo Switch. It is set in the Hisui region and asks players to catch and research Pokémon in open areas.",
  summaryEs:
    "Pokémon Legends: Arceus es un juego de rol de acción de 2022 desarrollado por Game Freak y publicado por Nintendo para Nintendo Switch. Ambientado en la región de Hisui, invita a capturar e investigar Pokémon en zonas abiertas.",
  notes:
    "Amateur static recompilation of the Switch game for Windows, built from the player's own files. It is an independent learning project; expect missing polish and bring your own dump.",
  notesEs:
    "Recompilación estática amateur del juego de Switch para Windows, construida desde los archivos del propio jugador. Es un proyecto de aprendizaje independiente; no esperes acabado y aporta tu propio dump.",
  cover: {
    src: "https://openportsgames.com/covers/generated/pokemon-legends-arceus.svg",
    alt: "Pokémon Legends: Arceus (generated cover)",
    credit: "OpenPortsGames",
  },
};
