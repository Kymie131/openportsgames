import type { Port } from "@/lib/ports/schema";

export const zoneOfTheEndersZoeRecompiled: Port = {
  schema: "port",
  id: "zone-of-the-enders-zoe-recompiled",
  title: "Zone of the Enders (ZOE-Recompiled)",
  game: "Zone of the Enders",
  developers: ["Yaz-Myst"],
  publisher: "Konami",
  originalYear: 2001,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.1.0", date: "2026-11-14" },
  sources: ["https://github.com/Yaz-Myst/ZOE-Recompiled"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["PlayStation 2"],
  summary:
    "Zone of the Enders is a 2001 action-adventure video game published by Konami for PlayStation 2.",
  summaryEs: "Zone of the Enders es un videojuego de acción y aventura de 2001 publicado por Konami para PlayStation 2.",
  notes: "Fan-made recompilation of Zone of the Enders. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Zone of the Enders. Requiere tu propia copia del juego.",
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Boxarts/Zone%20of%20the%20Enders%20(Europe)%20(En,Fr,De,It).png",
    alt: "Zone of the Enders (box art)",
    credit: "libretro",
  },
};
