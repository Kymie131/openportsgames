import type { Port } from "@/lib/ports/schema";

export const superMarioGalaxyWiiu: Port = {
  schema: "port",
  id: "super-mario-galaxy-wiiu",
  title: "Super Mario Galaxy (Wii U)",
  game: "Super Mario Galaxy",
  developers: ["utking"],
  publisher: "Nintendo",
  originalYear: 2007,
  portType: "decompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["wiiu"],
  status: "alpha",
  release: { version: "4.3.1-alpha", date: "2026-11-30" },
  sources: ["https://github.com/utsnik/mario-wiiu-ports"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["Wii"],
  summary:
    "Super Mario Galaxy is a 2007 platformer developed by Nintendo EAD Tokyo and published by Nintendo for the Wii. Mario travels between miniature planets to rescue Princess Peach and collect Power Stars.",
  summaryEs:
    "Super Mario Galaxy es un plataformas de 2007 desarrollado por Nintendo EAD Tokyo y publicado por Nintendo para Wii. Mario viaja entre planetas en miniatura para rescatar a la Princesa Peach y reunir Power Stars.",
  notes:
    "Native Wii U port built from the Petari decompilation with a custom GX2 graphics backend. It runs as a .wuhb app with 720p output, GamePad streaming, touch or right-stick Star Pointer, Wii Remote and Pro Controller support. Alpha build with some crashes.",
  notesEs:
    "Port nativo para Wii U construido desde la descompilación Petari con un backend gráfico GX2 propio. Funciona como app .wuhb a 720p, con streaming al GamePad, Star Pointer táctil o con el stick derecho y soporte de Wii Remote y Pro Controller. Build alfa con algunos cierres.",
  downloads: [
    {
      label: "Wii U (.wuhb pack)",
      url: "https://github.com/utsnik/mario-wiiu-ports/releases/download/smg-wiiu-alpha4.3.1/smg-wiiu-alpha4.3.1.zip",
      size: "7.8 MB",
    },
    {
      label: "Wii U Pack Helper",
      url: "https://github.com/utsnik/mario-wiiu-ports/releases/download/smg-wiiu-alpha4.3.1/WiiU-Pack-Helper.exe",
      size: "36.1 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii/master/Named_Snaps/Super%20Mario%20Galaxy%20(USA).png",
      alt: "Super Mario Galaxy gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/super-mario-galaxy.svg",
    alt: "Super Mario Galaxy (generated cover)",
    credit: "OpenPortsGames",
  },
};
