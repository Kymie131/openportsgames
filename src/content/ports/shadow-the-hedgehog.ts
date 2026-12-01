import type { Port } from "@/lib/ports/schema";

export const ShadowTheHedgehog: Port = {
  schema: "port",
  id: "shadow-the-hedgehog",
  title: "Shadow the Hedgehog",
  game: "Shadow the Hedgehog",
  developers: ["dev-camo"],
  publisher: "Unknown",
  originalYear: 2005,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/dev-camo/shadow-decomp"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Xbox"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Shadow%20the%20Hedgehog%20(USA).png",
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
  notes: "Decompilation of Shadow the Hedgehog (Other).",
  notesEs: "Decompilación de Shadow the Hedgehog (Other).",
};
