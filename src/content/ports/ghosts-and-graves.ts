import type { Port } from "@/lib/ports/schema";

export const GhostsAndGraves: Port = {
  schema: "port",
  id: "ghosts-and-graves",
  title: "Ghosts and Graves (NES)",
  game: "Ghosts and Graves",
  developers: ["AnthonyBongers"],
  publisher: "AnthonyBongers",
  originalYear: 2024,
  portType: "decompilation",
  genre: "puzzle",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/AnthonyBongers/GhostsAndGraves"],
  license: { spdx: "Unlicense" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo Entertainment System"],
  summary: "Ghosts and Graves is a 2024 NES homebrew demake of Tents and Trees, written in 6502 assembly by AnthonyBongers.",
  summaryEs: "Ghosts and Graves es una versión casera para NES de 2024 de Tents and Trees, escrita en ensamblador 6502 por AnthonyBongers.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/AnthonyBongers/GhostsAndGraves/HEAD/reference/gameplay.gif",
      alt: "Ghosts and Graves port screenshot",
      credit: "AnthonyBongers/GhostsAndGraves",
    },
    {
      src: "https://raw.githubusercontent.com/AnthonyBongers/GhostsAndGraves/HEAD/reference/gameplay.png",
      alt: "Ghosts and Graves port screenshot",
      credit: "AnthonyBongers/GhostsAndGraves",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/ghosts-and-graves.svg",
    alt: "Ghosts And Graves (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "Ghosts and Graves is a Tents And Trees demake in 6502 assembly for the NES.",
  notesEs: "Ghosts and Graves es un demake de Tents And Trees en ensamblador 6502 para NES.",
};
