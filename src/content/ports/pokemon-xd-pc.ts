import type { Port } from "@/lib/ports/schema";

export const pokemonXdPc: Port = {
  schema: "port",
  id: "pokemon-xd-pc",
  title: "Pokémon XD: Gale of Darkness (PC)",
  game: "Pokémon XD: Gale of Darkness",
  developers: ["imyourhuckleberryponcho"],
  publisher: "Nintendo",
  originalYear: 2005,
  portType: "reimplementation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.8.12", date: "2026-12-01" },
  sources: ["https://github.com/imyourhuckleberryponcho/Pokemon-XD-PC-Port"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["GameCube"],
  summary:
    "Pokémon XD: Gale of Darkness is a 2005 role-playing game developed by Genius Sonority and published by Nintendo for the GameCube. It follows Michael and Eevee against Cipher's Shadow Pokémon.",
  summaryEs:
    "Pokémon XD: Gale of Darkness es un juego de rol de 2005 desarrollado por Genius Sonority y publicado por Nintendo para GameCube. Sigue a Michael y Eevee contra los Pokémon Sombra de Cipher.",
  notes: "Native Windows port of the GameCube game. Requires your own copy.",
  notesEs: "Port nativo para Windows del juego de GameCube. Requiere tu propia copia.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/b/b7/Pok%C3%A9mon_XD-_Gale_of_Darkness_Coverart.png",
    alt: "Pokémon XD: Gale of Darkness (box art)",
    credit: "Wikipedia",
  },
};
