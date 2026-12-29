import type { Port } from "@/lib/ports/schema";

export const lordOfApocalypseRecompiled: Port = {
  schema: "port",
  id: "lord-of-apocalypse-recompiled",
  title: "Lord of Apocalypse (Recompiled)",
  game: "Lord of Apocalypse",
  developers: ["Khagatai"],
  publisher: "Square Enix",
  originalYear: 2011,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.2.0", date: "2026-12-09" },
  sources: ["https://github.com/Khagatai/Lord-of-Apocalypse-Recompiled"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["PlayStation Portable"],
  summary:
    "Lord of Apocalypse is a 2011 action-adventure video game published by Square Enix for PlayStation Portable.",
  summaryEs: "Lord of Apocalypse es un videojuego de acción y aventura de 2011 publicado por Square Enix para PlayStation Portable.",
  notes: "Fan-made recompilation of Lord of Apocalypse. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Lord of Apocalypse. Requiere tu propia copia del juego.",
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_Portable/master/Named_Boxarts/Lord%20of%20Apocalypse%20(Japan).png",
    alt: "Lord of Apocalypse (box art)",
    credit: "libretro",
  },
};
