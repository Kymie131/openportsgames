import type { Port } from "@/lib/ports/schema";

export const skateItPsp: Port = {
  schema: "port",
  id: "skate-it-psp",
  title: "Skate It (PSP)",
  game: "Skate It",
  developers: ["slimhagrid"],
  publisher: "Electronic Arts",
  originalYear: 2008,
  portType: "source-port",
  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["psp"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/slimhagrid/Skate-It-PSP"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo DS"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_DS/master/Named_Snaps/Skate%20It%20(USA)%20(En%2CFr%2CDe%2CEs%2CIt%2CNl).png",
      alt: "Skate It gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/e/e3/Skate-it-box-cover.jpg",
    alt: "Skate It (box art)",
    credit: "Wikipedia",
  },
  summary: "Skate It is a skateboarding video game developed by EA Black Box, EA Montreal, and Exient Entertainment for the Nintendo DS, Wii, and iOS. The game is a spin-off of 2007's Skate and was released in 2008.",
  summaryEs: "Skate It es un videojuego de skateboarding para Nintendo DS, Wii y iOS. En su versión para Wii permite el uso de la Wii Balance Board para una mayor sensación de realismo. El juego, desarrollado por Electronic Arts, fue lanzado al mercado en Norteamérica, Europa y Australia durante el mes de noviembre de 2008.",
  notes: "Skate It (Electronic Arts, 2008) running on PlayStation Portable through source port. You need your own copy of the game.",
  notesEs: "Skate It (Electronic Arts, 2008) en PlayStation Portable mediante port de código. Necesitas tu propia copia del juego.",
};
