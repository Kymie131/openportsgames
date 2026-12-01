import type { Port } from "@/lib/ports/schema";

export const twoShip: Port = {
  schema: "port",
  id: "2ship2harkinian",
  title: "2 Ship 2 Harkinian",
  game: "The Legend of Zelda: Majora's Mask",
  developers: ["Nintendo EAD"],
  publisher: "Nintendo",
  originalYear: 2000,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  platforms: ["windows", "linux", "macos"],
  status: "stable",
  release: { version: "5.0.1", date: "2026-09-18" },
  sources: ["https://github.com/2ship2harkinian/2ship2harkinian"],
  discord: "https://discord.com/invite/sxrPyuh697",
  website: "https://www.harbourmasters.org/game/2ship2harkinian",
  license: {
    spdx: "CC0-1.0",
  },
  verified: true,
  verifiedAt: "2026-09-19",
  summary: "The Legend of Zelda: Majora's Mask is a 2000 action-adventure game developed and published by Nintendo for the Nintendo 64. It is the second game in The Legend of Zelda series to use 3D graphics, following Ocarina of Time (1998). Designed by a creative team led by Eiji Aonuma, Yoshiaki Koizumi, and Shigeru Miyamoto, Majora's Mask was completed in less than two years. It features enhanced graphics and several gameplay changes, but reuses elements and character models from Ocarina of Time, a creative decision made necessary by time constraints.",
  summaryEs: "The Legend of Zelda: Majora's Mask es un videojuego de acción-aventura del año 2000 desarrollado y publicado por Nintendo para la Nintendo 64. Fue el segundo juego de The Legend of Zelda que utilizó gráficos 3D, después de Ocarina of Time (1998). Diseñado por un equipo creativo liderado por Eiji Aonuma, Yoshiaki Koizumi y Shigeru Miyamoto, Majora's Mask se completó en menos de dos años.",
  notes:
    "Native port of Majora's Mask from the decompilation project. Requires the original North American Majora's Mask N64 ROM (legally obtained).",
  notesEs:
    "Port nativo de Majora's Mask a partir del proyecto de decompilación. Requiere la ROM original norteamericana de Majora's Mask para N64 (obtenida legalmente).",
  installGuide: {
    steps: [
      "Own a copy of Majora's Mask, from the Nintendo 64 cartridge or the Nintendo 3DS release.",
      "Extract the game data following the project's official extraction guide using the version you own.",
      "Run the project's extraction tool to build the o2r.otr archive and place it next to the executable.",
      "Launch the port; the game data is read locally from o2r.otr and never distributed.",
    ],
    stepsEs: [
      "Ten una copia de Majora's Mask, del cartucho de Nintendo 64 o de la versión para Nintendo 3DS.",
      "Extrae los datos del juego siguiendo la guía oficial de extracción del proyecto usando la versión que poseas.",
      "Ejecuta la herramienta de extracción del proyecto para generar el archivo o2r.otr y colócalo junto al ejecutable.",
      "Lanza el port; los datos del juego se leen localmente desde o2r.otr y nunca se redistribuyen.",
    ],
  },
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/2ship2harkinian/2ship2harkinian/releases/download/5.0.1/2Ship-Battler-Bravo-Win64.zip",
      size: "42.9 MB",
    },
    {
      label: "macOS",
      url: "https://github.com/2ship2harkinian/2ship2harkinian/releases/download/5.0.1/2Ship-Battler-Bravo-Mac.zip",
      size: "25.5 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/2ship2harkinian/2ship2harkinian/releases/download/5.0.1/2Ship-Battler-Bravo-Linux.zip",
      size: "15.5 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Legend%20of%20Zelda%2C%20The%20-%20Majora's%20Mask%20(USA).png",
      alt: "The Legend of Zelda: Majora's Mask gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/6/60/The_Legend_of_Zelda_-_Majora%27s_Mask_Box_Art.jpg",
    alt: "The Legend of Zelda: Majora's Mask (box art)",
    credit: "Wikipedia",
  },
  originalSystems: ["Nintendo 64"],
};
