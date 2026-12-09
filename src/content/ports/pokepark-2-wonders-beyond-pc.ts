import type { Port } from "@/lib/ports/schema";

export const pokepark2WondersBeyondPc: Port = {
  schema: "port",
  id: "pokepark-2-wonders-beyond-pc",
  title: "PokéPark 2: Wonders Beyond (PC)",
  game: "PokéPark 2: Wonders Beyond",
  developers: ["eliasm4r"],
  publisher: "Nintendo",
  originalYear: 2011,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos", "android"],
  status: "alpha",
  release: { version: "0.6.0-alpha", date: "2026-12-01" },
  sources: ["https://github.com/eliasm4r/WondersBeyondRecomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Wii"],
  summary:
    "PokéPark 2: Wonders Beyond is a 2011 action-adventure game developed by Creatures Inc. and published by Nintendo for the Wii. Pikachu and his friends explore PokéPark to rescue missing Pokémon.",
  summaryEs:
    "PokéPark 2: Wonders Beyond es un juego de acción y aventura de 2011 desarrollado por Creatures Inc. y publicado por Nintendo para Wii. Pikachu y sus amigos exploran PokéPark para rescatar a Pokémon desaparecidos.",
  notes:
    "Static recompilation of the Wii game with up to 240 fps, widescreen, HD textures and native Windows, Linux, macOS and Android builds. Requires your own game files.",
  notesEs:
    "Recompilación estática del juego de Wii con hasta 240 fps, pantalla ancha, texturas HD y builds nativas para Windows, Linux, macOS y Android. Requiere tus propios archivos del juego.",
    cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/d/d3/Pok%C3%A9Park_2_-_Wonders_Beyond_cover.png",
    alt: "PokéPark 2: Wonders Beyond (box art)",
    credit: "Wikipedia",
  },
};
