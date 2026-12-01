import type { Port } from "@/lib/ports/schema";

export const WcwNwoThunder: Port = {
  schema: "port",
  id: "wcw-nwo-thunder",
  title: "WCW/nWo Thunder",
  game: "WCW/nWo Thunder",
  developers: ["martinbean"],
  publisher: "THQ",
  originalYear: 1998,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/martinbean/thunder"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/WCW-nWo%20Thunder%20(USA).png",
      alt: "WCW/nWo Thunder gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/e/e9/WCW_nWo_Thunder_Coverart.png",
    alt: "WCW/nWo Thunder (box art)",
    credit: "Wikipedia",
  },
  summary: "WCW/nWo Thunder is a professional wrestling video game based on the professional wrestling television show of the same name, developed by Inland Productions and released on the PlayStation console by THQ in January 1999. Thunder is the sequel to WCW Nitro and updates the previous game with new characters and features, including cage matches, battle royals, weapon use, and the ability to select what stable each wrestler competed for. However, Thunder received poor reviews.",
  summaryEs: "WCW/nWo Thunder es un videojuego de acción y aventura publicado por THQ en 1998.",
  notes: "Decompilation of the WCW/nWo Thunder video game on PlayStation.",
  notesEs: "Decompilación del videojuego WCW/nWo Thunder para PlayStation.",
};
