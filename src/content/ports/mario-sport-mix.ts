import type { Port } from "@/lib/ports/schema";

export const MarioSportMix: Port = {
  schema: "port",
  id: "mario-sport-mix",
  title: "Mario Sports Mix",
  game: "Mario Sports Mix",
  developers: ["EltyDev"],
  publisher: "Nintendo",
  originalYear: 2010,
  portType: "decompilation",
  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/EltyDev/MSM-decomp"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Wii"],
  summary: "Mario Sports Mix is a 2010 sports game developed by Square Enix and published by Nintendo for the Wii, mixing basketball, volleyball, hockey and dodgeball.",
  summaryEs: "Mario Sports Mix es un juego de deportes de 2010 desarrollado por Square Enix y publicado por Nintendo para Wii, con baloncesto, voleibol, hockey y balón prisionero.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii/master/Named_Snaps/Mario%20Sports%20Mix%20(USA).png",
      alt: "Mario Sports Mix gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/0/02/Mario_Sports_Mix_Box_Art.jpg",
    alt: "Mario Sports Mix (box art)",
    credit: "Wikipedia",
  },
  notes: "Mario Sport Mix decompilation.",
  notesEs: "Decompilación de Mario Sport Mix.",
};
