import type { Port } from "@/lib/ports/schema";

export const shadowTheHedgehogPc: Port = {
  schema: "port",
  id: "shadow-the-hedgehog-pc",
  title: "Shadow the Hedgehog (PC)",
  game: "Shadow the Hedgehog",
  developers: ["nicolasserpa"],
  publisher: "Sonic Team",
  originalYear: 2005,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/nicolasserpa/shadow-the-hedgehog-recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 2"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/Shadow%20the%20Hedgehog%20(USA)%20(En%2CJa%2CFr%2CDe%2CEs%2CIt).png",
      alt: "Shadow the Hedgehog gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/4/41/ShadowTheHedgehogSA2.png",
    alt: "Shadow the Hedgehog (box art)",
    credit: "Wikipedia",
  },
  summary: "Shadow the Hedgehog is a 2005 platform game developed by Sega Studios USA and published by Sega. It is a spinoff from the Sonic the Hedgehog series starring the character Shadow. It follows the amnesiac Shadow's attempts to learn about his past during an alien invasion. Gameplay is similar to previous Sonic games, featuring fast-paced platforming and ring collecting, but introduces third-person shooter and nonlinear elements. Shadow uses a variety of weapons to defeat enemies and complete missions that determine the plot and playable levels.",
  summaryEs: "Shadow the Hedgehog es un videojuego de plataformas de 2005 desarrollado por Sega Studios USA —la antigua división estadounidense de Sonic Team— y publicado por Sega como parte de la serie Sonic the Hedgehog. Sirviendo de secuela de Sonic Heroes, el juego sigue a Shadow the Hedgehog, una creación del abuelo del Doctor Eggman, el Prof. Gerald Robotnik con la ayuda de Black Doom, mientras intenta aprender sobre su pasado mientras sufre de amnesia.",
  notes: "Shadow the Hedgehog (Sonic Team, 2005) running on Windows through static recompilation. You need your own copy of the game.",
  notesEs: "Shadow the Hedgehog (Sonic Team, 2005) en Windows mediante recompilación estática. Necesitas tu propia copia del juego.",
};
