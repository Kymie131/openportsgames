import type { Port } from "@/lib/ports/schema";

export const AidynChroniclesTheFirstMage: Port = {
  schema: "port",
  id: "aidyn-chronicles-the-first-mage",
  title: "Aidyn Chronicles: The First Mage",
  game: "Aidyn Chronicles: The First Mage",
  developers: ["blackgamma7"],
  publisher: "THQ",
  originalYear: 2001,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/blackgamma7/Aidyn"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Aidyn%20Chronicles%20-%20The%20First%20Mage%20(USA).png",
      alt: "Aidyn Chronicles: The First Mage gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/6/62/Aidyn_Chronicles-_The_First_Mage_game_cover.jpg",
    alt: "Aidyn Chronicles: The First Mage (cover)",
    credit: "Wikipedia",
  },
  summary: "Aidyn Chronicles: The First Mage is a 2001 role-playing video game developed by Canadian studio H2O Entertainment and published by THQ for the Nintendo 64 video game console. It was released in North America on March 20, 2001, and in Europe on August 3, 2001. The player controls Alaron, a young squire who has been poisoned and seeks a cure. The game takes place in a 3D environment and features a party system, turn-based combat, abilities, items, and skill levels.",
  summaryEs: "Aidyn Chronicles: The First Mage es un videojuego de rol desarrollado por H2O Entertainment y publicado por THQ para Nintendo 64.",
  notes: "Decompilation of Aidyn Chronicles: the First Mage on the Nintendo 64.",
  notesEs: "Decompilación de Aidyn Chronicles: The First Mage para Nintendo 64.",
};
