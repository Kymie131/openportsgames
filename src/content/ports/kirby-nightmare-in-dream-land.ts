import type { Port } from "@/lib/ports/schema";

export const KirbyNightmareInDreamLand: Port = {
  schema: "port",
  id: "kirby-nightmare-in-dream-land",
  title: "Kirby: Nightmare in Dream Land",
  game: "Kirby: Nightmare in Dream Land",
  developers: ["overjt"],
  publisher: "Nintendo",
  originalYear: 2002,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/overjt/knidl"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Game Boy Advance"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Snaps/Kirby%20-%20Nightmare%20in%20Dream%20Land%20(USA).png",
      alt: "Kirby: Nightmare in Dream Land gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/a/ae/Kirby%27s_Adventure_Coverart.png",
    alt: "Kirby: Nightmare in Dream Land (cover)",
    credit: "Wikipedia",
  },
  summary: "Kirby's Adventure is a 1993 platform game developed by HAL Laboratory and published by Nintendo for the Nintendo Entertainment System (NES). It is the second game in the Kirby series after Kirby's Dream Land (1992) on the Game Boy and the first to include the Copy Ability, which allows the main character Kirby to gain new powers by eating certain enemies. The game centers around Kirby traveling across Dream Land to repair the Star Rod after King Dedede breaks it apart and gives the pieces to his minions.",
  summaryEs: "Kirby's Adventure, conocido como Hoshi no Kirby: Yume no Izumi no Monogatari en Japón, es un videojuego de plataformas de 1993 desarrollado por HAL Laboratory y publicado por Nintendo para Nintendo Entertainment System (NES). Es el segundo juego de la serie Kirby después de Kirby's Dream Land (1992) en Game Boy y el primero en incluir la habilidad de copia, que permite al personaje principal Kirby obtener nuevos poderes al comerse a ciertos enemigos.",
  notes: "Decompilation of Kirby: Nightmare in Dream Land (Other).",
  notesEs: "Decompilación de Kirby: Nightmare in Dream Land (Other).",
};
