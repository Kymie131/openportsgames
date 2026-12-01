import type { Port } from "@/lib/ports/schema";

export const AdvanceWars2BlackHoleRising: Port = {
  schema: "port",
  id: "advance-wars-2-black-hole-rising",
  title: "Advance Wars 2: Black Hole Rising",
  game: "Advance Wars 2: Black Hole Rising",
  developers: ["Eebit"],
  publisher: "Nintendo",
  originalYear: 2003,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/Eebit/aw2bhr"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Game Boy Advance"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Snaps/Advance%20Wars%202%20-%20Black%20Hole%20Rising%20(USA).png",
      alt: "Advance Wars 2: Black Hole Rising gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Advance/Named_Boxarts/Advance%20Wars%202%20-%20Black%20Hole%20Rising%20(Europe)%20(En,Fr,De,Es,It)%20(Virtual%20Console).png",
    alt: "Advance Wars 2: Black Hole Rising (box art)",
    credit: "Box art",
  },
  summary: "Advance Wars 2: Black Hole Rising is a turn-based strategy video game developed by Intelligent Systems and published by Nintendo for the Game Boy Advance. It was released in North America and PAL regions in 2003. It is the second game in the Advance Wars sub-series of Nintendo Wars. It is preceded by Advance Wars and followed by Advance Wars: Dual Strike. Despite being developed in the region, the original Japanese release was canceled, but the game was later released in the region alongside the original Advance Wars as part of a compilation cartridge called Game Boy Wars Advance 1+2 in 2004.",
  summaryEs: "Advance Wars 2: Black Hole Rising es un videojuego de estrategia por turnos para Game Boy Advance, perteneciente a la serie de juegos Nintendo Wars.",
  notes: "Decompilation of Advance Wars 2: Black Hole Rising (GBA).",
  notesEs: "Decompilación de Advance Wars 2: Black Hole Rising (GBA).",
};
