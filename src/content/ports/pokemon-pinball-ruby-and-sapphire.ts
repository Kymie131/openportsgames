import type { Port } from "@/lib/ports/schema";

export const PokemonPinballRubyAndSapphire: Port = {
  schema: "port",
  id: "pokemon-pinball-ruby-and-sapphire",
  title: "Pokemon Pinball Ruby & Sapphire",
  game: "Pokemon Pinball Ruby & Sapphire",
  developers: ["pret"],
  publisher: "Nintendo",
  originalYear: 2003,
  portType: "decompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/pret/pokepinballrs"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Game Boy Advance"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/pret/pokepinballrs/HEAD/graphics/stage/main/capture_screen_absorb_fx.png",
      alt: "Pokemon Pinball Ruby & Sapphire port screenshot",
      credit: "pret/pokepinballrs",
    },
    {
      src: "https://raw.githubusercontent.com/pret/pokepinballrs/HEAD/graphics/stage/main/capture_screen_absorb_fx_frame_0.png",
      alt: "Pokemon Pinball Ruby & Sapphire port screenshot",
      credit: "pret/pokepinballrs",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/8/82/Pokemonpinballrubyandsapphire.png",
    alt: "Pokemon Pinball Ruby & Sapphire (box art)",
    credit: "Wikipedia",
  },
  summary: "Pokémon Pinball: Ruby & Sapphire is a 2003 pinball game developed by Jupiter and published by The Pokémon Company and Nintendo for the Game Boy Advance handheld game console. It was first revealed at E3 2003. The North American release was done to coincide with the fifth anniversary of the North American release of Pokémon Red and Blue. It is based on Pokémon Ruby and Sapphire, and is a sequel to Pokémon Pinball for the Game Boy Color.",
  summaryEs: "Pokémon Pinball: Rubí y Zafiro es un videojuego de pinball basado en Pokémon Rubí y Zafiro, desarrollado por Jupiter y distribuido por Nintendo para Game Boy Advance. Se trata de la secuela directa de Pokémon Pinball, y al igual que en su predecesor, una Poké Ball hará la función de bola con la que capturar a los Pokémon que vayan apareciendo. La mayoría de los objetos que aparecen en cada tablero están relacionados con Pokémon.",
  notes: "Decompilation of Pokémon Pinball: Ruby & Sapphire.",
  notesEs: "Decompilación de Pokémon Pinball: Ruby & Sapphire.",
};
