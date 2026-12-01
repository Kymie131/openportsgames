import type { Port } from "@/lib/ports/schema";

export const ffccEchoesOfTimeRecomp: Port = {
  schema: "port",
  id: "ffcc-echoes-of-time-recomp",
  title: "Final Fantasy Crystal Chronicles: Echoes of Time (PC)",
  game: "Final Fantasy Crystal Chronicles: Echoes of Time",
  developers: ["JonathanDC64"],
  publisher: "Square Enix",
  originalYear: 2009,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows","linux"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/JonathanDC64/FFCCEOT-Recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo DS"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_DS/master/Named_Snaps/Final%20Fantasy%20Crystal%20Chronicles%20-%20Echoes%20of%20Time%20(USA)%20(En%2CFr%2CEs).png",
      alt: "Final Fantasy Crystal Chronicles: Echoes of Time gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/1/15/CC_Echoes_of_Time_cover_art.jpg",
    alt: "Final Fantasy Crystal Chronicles: Echoes of Time (box art)",
    credit: "Wikipedia",
  },
  summary: "Final Fantasy Crystal Chronicles: Echoes of Time is a Wii and Nintendo DS action role-playing game in the Final Fantasy Crystal Chronicles series developed by Square Enix.",
  summaryEs: "Final Fantasy Crystal Chronicles: Echoes of Time es un videojuego de rol publicado por Square Enix en 2009.",
  notes: "Native PC port of Final Fantasy Crystal Chronicles: Echoes of Time (Nintendo DS, 2009) by static recompilation: the ARM code is translated to C and compiled on your PC, not emulated. Bring your own ROM. Latest tag: v0.3.1-alpha.",
  notesEs: "Port nativo a PC de Final Fantasy Crystal Chronicles: Echoes of Time (Nintendo DS, 2009) por recompilación estática: el código ARM se traduce a C y se compila en tu PC, no se emula. Aporta tu propia ROM. Último tag: v0.3.1-alpha.",
};
