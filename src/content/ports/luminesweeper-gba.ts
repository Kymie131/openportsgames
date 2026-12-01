import type { Port } from "@/lib/ports/schema";

export const luminesweeperGba: Port = {
  schema: "port",
  id: "luminesweeper-gba",
  title: "Luminesweeper (GBA)",
  game: "Lumines",
  developers: ["Damian Yerrick"],
  publisher: "Bandai",
  originalYear: 2004,
  portType: "reimplementation",
  genre: "puzzle",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["gba"],
  status: "stable",
  release: { version: null, date: null },
  sources: ["https://pineight.com/lu/"],
  license: { spdx: "GPL-2.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-11-25",
  originalSystems: ["PlayStation Portable"],
  summary:
    "Lumines is a 2004 puzzle game developed by Q Entertainment and published by Bandai for the PlayStation Portable. Players arrange falling blocks into same-colour squares that a moving timeline clears.",
  summaryEs:
    "Lumines es un juego de puzles de 2004 desarrollado por Q Entertainment y publicado por Bandai para PlayStation Portable. Los jugadores colocan bloques que caen formando cuadrados del mismo color que borra una línea de tiempo en movimiento.",
  notes:
    "GBA homebrew that mixes Lumines with Minesweeper. The left mode recreates Lumines' falling blocks and sweeping timeline, the right mode is a Minesweeper variant, and the package includes a skin compiler and full source.",
  notesEs:
    "Homebrew para GBA que mezcla Lumines con Buscaminas. El modo izquierdo recrea los bloques y la línea de barrido de Lumines, el derecho es una variante del Buscaminas, y el paquete incluye compilador de skins y código fuente.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_Portable/master/Named_Snaps/Lumines%20(USA)%20(v1.01).png",
      alt: "Lumines gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/lumines.svg",
    alt: "Lumines (generated cover)",
    credit: "OpenPortsGames",
  },
};
