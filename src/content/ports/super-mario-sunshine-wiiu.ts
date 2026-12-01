import type { Port } from "@/lib/ports/schema";

export const superMarioSunshineWiiu: Port = {
  schema: "port",
  id: "super-mario-sunshine-wiiu",
  title: "Super Mario Sunshine (Wii U)",
  game: "Super Mario Sunshine",
  developers: ["utking"],
  publisher: "Nintendo",
  originalYear: 2002,
  portType: "decompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["wiiu"],
  status: "alpha",
  release: { version: "2.1-test2", date: "2026-11-22" },
  sources: ["https://github.com/utsnik/mario-wiiu-ports"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-12-01",
  originalSystems: ["GameCube"],
  summary:
    "Super Mario Sunshine is a 2002 platformer developed and published by Nintendo for the GameCube. Mario cleans up Isle Delfino with FLUDD while searching for Shadow Mario.",
  summaryEs:
    "Super Mario Sunshine es un plataformas de 2002 desarrollado y publicado por Nintendo para GameCube. Mario limpia la Isla Delfino con FLUDD mientras busca a Shadow Mario.",
  notes:
    "Native Wii U port built from the Super Mario Sunshine decompilation with a Wii U graphics backend. Runs as a .wuhb app at 30 FPS in 16:9 or 4:3, with GamePad play, Pro Controller, Wii Remote and Nunchuk support and optional HD textures.",
  notesEs:
    "Port nativo para Wii U construido desde la descompilación de Super Mario Sunshine con un backend gráfico de Wii U. Funciona como app .wuhb a 30 FPS en 16:9 o 4:3, con GamePad, Pro Controller, Wii Remote y Nunchuk y texturas HD opcionales.",
  downloads: [
    {
      label: "Wii U (.wuhb pack)",
      url: "https://github.com/utsnik/mario-wiiu-ports/releases/download/sms-wiiu-alpha2.1-test2/sms-wiiu-alpha2.1-test2.zip",
      size: "5.1 MB",
    },
    {
      label: "Wii U Pack Helper",
      url: "https://github.com/utsnik/mario-wiiu-ports/releases/download/sms-wiiu-alpha2.1-test2/WiiU-Pack-Helper.exe",
      size: "36.1 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/Super%20Mario%20Sunshine%20(USA).png",
      alt: "Super Mario Sunshine gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/super-mario-sunshine.svg",
    alt: "Super Mario Sunshine (generated cover)",
    credit: "OpenPortsGames",
  },
};
