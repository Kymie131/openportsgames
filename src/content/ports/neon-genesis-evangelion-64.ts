import type { Port } from "@/lib/ports/schema";

export const NeonGenesisEvangelion64: Port = {
  schema: "port",
  id: "neon-genesis-evangelion-64",
  title: "Neon Genesis Evangelion 64",
  game: "Neon Genesis Evangelion",
  developers: ["farisawan-2000"],
  publisher: "Bandai",
  originalYear: 1999,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/farisawan-2000/evangelion"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Neon%20Genesis%20Evangelion%20(Japan).png",
      alt: "Neon Genesis Evangelion gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/c/cf/Neon_Genesis_Evangelion_64_Game_Box.jpg",
    alt: "Neon Genesis Evangelion 64 (box art)",
    credit: "Wikipedia",
  },
  summary: "Neon Genesis Evangelion is a 1999 action game developed and published by Bandai for the Nintendo 64, based on the anime series.",
  summaryEs: "Neon Genesis Evangelion es un juego de acción de 1999 desarrollado y publicado por Bandai para Nintendo 64, basado en la serie de anime.",
  notes: "WIP Decompilation of the only anime game on N64.",
  notesEs: "Decompilación de Neon Genesis Evangelion 64 (N64), en desarrollo.",
};
