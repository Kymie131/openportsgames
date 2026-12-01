import type { Port } from "@/lib/ports/schema";

export const recomprandoMmrecomprando: Port = {
  schema: "port",
  id: "recomprando-mmrecomprando",
  title: "The Legend of Zelda: Majora's Mask (MMRecompRando)",
  game: "The Legend of Zelda: Majora's Mask",
  developers: ["RecompRando"],
  publisher: "Nintendo",
  originalYear: 2000,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.9.5", date: "2026-01-07" },
  sources: ["https://github.com/RecompRando/MMRecompRando"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Nintendo 64"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/RecompRando/MMRecompRando/releases/download/v0.9.5a/MMRecompRando.zip",
      size: "22.2 MB",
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
  summary: "The Legend of Zelda: Majora's Mask is a 2000 action-adventure game developed and published by Nintendo for the Nintendo 64. It is the second game in The Legend of Zelda series to use 3D graphics, following Ocarina of Time (1998). Designed by a creative team led by Eiji Aonuma, Yoshiaki Koizumi, and Shigeru Miyamoto, Majora's Mask was completed in less than two years. It features enhanced graphics and several gameplay changes, but reuses elements and character models from Ocarina of Time, a creative decision made necessary by time constraints.",
  summaryEs: "The Legend of Zelda: Majora's Mask es un videojuego de acción-aventura del año 2000 desarrollado y publicado por Nintendo para la Nintendo 64. Fue el segundo juego de The Legend of Zelda que utilizó gráficos 3D, después de Ocarina of Time (1998). Diseñado por un equipo creativo liderado por Eiji Aonuma, Yoshiaki Koizumi y Shigeru Miyamoto, Majora's Mask se completó en menos de dos años.",
  notes: "The Legend of Zelda: Majora's Mask: static recompilation by RecompRando for Windows. Bring your own copy of the game.",
  notesEs: "The Legend of Zelda: Majora's Mask: recompilación estática de RecompRando para Windows. Aporta tu propia copia del juego.",
};
