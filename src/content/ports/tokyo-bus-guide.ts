import type { Port } from "@/lib/ports/schema";

export const TokyoBusGuide: Port = {
  schema: "port",
  id: "tokyo-bus-guide",
  title: "Tokyo Bus Guide",
  game: "Tokyo Bus Guide",
  developers: ["lhsazevedo"],
  publisher: "Unknown",
  originalYear: 1999,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/lhsazevedo/tbg-decomp"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Dreamcast"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sega_-_Dreamcast/master/Named_Snaps/Tokyo%20Bus%20Guide%20(Japan).png",
      alt: "Tokyo Bus Guide gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sega%20-%20Dreamcast/Named_Boxarts/Tokyo%20Bus%20Guide%20(Japan)%20(Rev%20A).png",
    alt: "Tokyo Bus Guide (box art)",
    credit: "Box art",
  },
  summary: "Tokyo Bus Guide is a action-adventure game in 1999.",
  summaryEs: "Tokyo Bus Guide es un videojuego de acción y aventura en 1999.",
  notes: "Decompiling Tokyo Bus Guide (東京バス案内) for the Sega Dreamcast.",
  notesEs: "Decompilación de Tokyo Bus Guide (東京バス案内) para Sega Dreamcast.",
};
