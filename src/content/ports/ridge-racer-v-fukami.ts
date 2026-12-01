import type { Port } from "@/lib/ports/schema";

export const ridgeRacerVFukami: Port = {
  schema: "port",
  id: "ridge-racer-v-fukami",
  title: "Fukami (Ridge Racer V)",
  game: "Ridge Racer V",
  developers: ["danisandoval"],
  publisher: "Namco",
  originalYear: 2000,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "stable",
  release: { version: "1.1.0", date: "2026-10-14" },
  sources: ["https://github.com/danisandoval/fukami"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-21",
  originalSystems: ["PlayStation 2"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/danisandoval/fukami/releases/download/v1.1.0/Fukami-1.1.0-windows-x86_64.zip",
      size: "22.6 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/Ridge%20Racer%20V%20(USA).png",
      alt: "Ridge Racer V gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/1/1b/RidgeRacerVCover.jpg",
    alt: "Ridge Racer V (box art)",
    credit: "Wikipedia",
  },
  summary: "Ridge Racer V is a 2000 racing video game developed and published by Namco for the PlayStation 2. It was released as a launch title for the console and later followed by an arcade version subtitled Arcade Battle. Ridge Racer V is the fifth main title of the Ridge Racer series following R4: Ridge Racer Type 4 and the only one to be released on PlayStation 2.",
  summaryEs: "Ridge Racer V es un videojuego de carreras desarrollado y publicado por Namco para PlayStation 2 y cabinas Namco System 246. Centrándose en las carreras de deriva a alta velocidad en la ficticia Ridge City, el juego presenta 7 pistas, 15 vehículos y 6 modos de juego. Además es el primer juego de la consola PlayStation 2.",
  notes: "Static recompilation of Ridge Racer V (PS2) with ultrawide resolutions and low input latency. No game files are distributed.",
  notesEs: "Recompilación estática de Ridge Racer V (PS2) con resoluciones ultrapanorámicas y baja latencia de entrada. No distribuye archivos del juego.",
};
