import type { Port } from "@/lib/ports/schema";

export const openLaraGba: Port = {
  schema: "port",
  id: "open-lara-gba",
  title: "OpenLara (GBA)",
  game: "Tomb Raider",
  developers: ["XProger"],
  publisher: "Eidos Interactive",
  originalYear: 1996,
  portType: "reimplementation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["gba"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/XProger/OpenLara"],
  license: { spdx: "BSD-2-Clause" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-11-25",
  originalSystems: ["PlayStation", "Sega Saturn"],
  summary:
    "Tomb Raider is a 1996 action-adventure game created by Core Design and published by Eidos Interactive. Archaeologist Lara Croft explores ancient tombs, solves traps and fights creatures while searching for a mysterious artefact.",
  summaryEs:
    "Tomb Raider es un juego de acción y aventura de 1996 creado por Core Design y publicado por Eidos Interactive. La arqueóloga Lara Croft explora tumbas antiguas, resuelve trampas y lucha contra criaturas mientras busca un artefacto misterioso.",
  notes:
    "GBA build of OpenLara, the open-source Tomb Raider engine reimplementation. It renders the original levels with the GBA's mode 4 bitmap and palette shading, and the current alpha includes three playable stages of Tomb Raider 1. Requires the original game data.",
  notesEs:
    "Build para GBA de OpenLara, la reimplementación libre del motor de Tomb Raider. Dibuja los niveles originales con el modo 4 de bitmap y sombreado por paleta de GBA, y la alfa actual incluye tres niveles jugables de Tomb Raider 1. Requiere los datos del juego original.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Tomb%20Raider%20(USA).png",
      alt: "Tomb Raider gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/tomb-raider.svg",
    alt: "Tomb Raider (generated cover)",
    credit: "OpenPortsGames",
  },
};
