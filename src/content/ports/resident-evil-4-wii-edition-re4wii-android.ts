import type { Port } from "@/lib/ports/schema";

export const residentEvil4WiiEditionRe4wiiAndroid: Port = {
  schema: "port",
  id: "resident-evil-4-wii-edition-re4wii-android",
  title: "Resident Evil 4 Wii Edition (RE4Wii-Android)",
  game: "Resident Evil 4 Wii Edition",
  developers: ["PotatoRecomp"],
  publisher: "Capcom",
  originalYear: 2007,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "2.1.2", date: "2026-12-08" },
  sources: ["https://github.com/PotatoRecomp/RE4Wii-Android"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-08",
  originalSystems: ["Wii"],
  summary:
    "Resident Evil 4 Wii Edition is a 2007 action-adventure video game published by Capcom for Wii.",
  summaryEs: "Resident Evil 4 Wii Edition es un videojuego de acción y aventura de 2007 publicado por Capcom para Wii.",
  notes: "Fan-made recompilation of Resident Evil 4 Wii Edition. Requires your own copy of the game.",
  notesEs: "Proyecto amateur: recompilación de Resident Evil 4 Wii Edition. Requiere tu propia copia del juego.",
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii/master/Named_Boxarts/Resident%20Evil%204%20-%20Wii%20Edition%20(Europe)%20(En,Fr,De,Es,It).png",
    alt: "Resident Evil 4 Wii Edition (box art)",
    credit: "libretro",
  },
};
