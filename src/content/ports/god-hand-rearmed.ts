import type { Port } from "@/lib/ports/schema";

export const godHandRearmed: Port = {
  schema: "port",
  id: "god-hand-rearmed",
  title: "God Hand: Rearmed",
  game: "God Hand",
  developers: ["God-Hand-Rearmed"],
  publisher: "Capcom",
  originalYear: 2006,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.6.9.6", date: "2026-11-24" },
  sources: ["https://github.com/God-Hand-Rearmed/God-Hand-Rearmed"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["PlayStation 2"],
  summary:
    "God Hand is a 2006 action-adventure beat 'em up developed by Clover Studio and published by Capcom for PlayStation 2. Gene uses customizable martial-arts moves against demons.",
  summaryEs:
    "God Hand es un juego de acción y aventura de 2006 desarrollado por Clover Studio y publicado por Capcom para PlayStation 2. Gene usa artes marciales personalizables contra demonios.",
  notes:
    "Project Kamite is a native Windows port of the PS2 game built by static recompilation. Requires your own copy of the game.",
  notesEs:
    "Project Kamite es un port nativo para Windows del juego de PS2 hecho mediante recompilación estática. Requiere tu propia copia del juego.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/God-Hand-Rearmed/God-Hand-Rearmed/HEAD/resources/options/title_gameplay.png",
      alt: "God Hand port screenshot",
      credit: "God-Hand-Rearmed/God-Hand-Rearmed",
    },
    {
      src: "https://raw.githubusercontent.com/God-Hand-Rearmed/God-Hand-Rearmed/HEAD/resources/options/title_gameplay_blur.png",
      alt: "God Hand port screenshot",
      credit: "God-Hand-Rearmed/God-Hand-Rearmed",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Boxarts/God%20Hand%20(Europe)%20(En,Fr,De,Es,It).png",
    alt: "God Hand (box art)",
    credit: "libretro",
  },
};
