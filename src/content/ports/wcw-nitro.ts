import type { Port } from "@/lib/ports/schema";

export const WcwNitro: Port = {
  schema: "port",
  id: "wcw-nitro",
  title: "WCW Nitro",
  game: "WCW Nitro",
  developers: ["martinbean"],
  publisher: "THQ",
  originalYear: 1999,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/martinbean/nitro"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/WCW%20Nitro%20(USA).png",
      alt: "WCW Nitro gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/7/72/WCW_Monday_Nitro_1995-1999_logo.svg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=original",
    alt: "WCW Nitro (cover)",
    credit: "Wikipedia",
  },
  summary: "WCW Nitro is a professional wrestling video game based on the television show WCW Monday Nitro. Released by THQ for the PlayStation game console in 1998, the game featured a large roster of playable WCW wrestlers as well as full motion video clips of the television show. The game was followed by WCW/nWo Thunder, which was based on Nitro's Thursday night counterpart. Ports for Nintendo 64 and Microsoft Windows were released later in 1998 and 1999 with the updated roster featured in Thunder.",
  summaryEs: "WCW Nitro es un videojuego de acción y aventura publicado por THQ en 1999.",
  notes: "Decompilation of the WCW Nitro video game on PlayStation.",
  notesEs: "Decompilación del videojuego WCW Nitro para PlayStation.",
};
