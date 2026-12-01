import type { Port } from "@/lib/ports/schema";

export const ZoidsLegacy: Port = {
  schema: "port",
  id: "zoids-legacy",
  title: "Zoids Legacy",  game: "Zoids Legacy",
  developers: ["jmacato"],  publisher: "Tomy",  originalYear: 2004,
  portType: "decompilation",  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/jmacato/ZoidsLegacyDecomp"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,  originalSystems: ["Game Boy Advance"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Snaps/Zoids%20Legacy%20(USA).png",
      alt: "Zoids Legacy gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20Game%20Boy%20Advance/Named_Boxarts/Zoids%20-%20Legacy%20(USA).png",
    alt: "Zoids Legacy (box art)",
    credit: "Box art",
  },  summary: "Zoids Legacy is a 2004 role-playing game developed by Amble and published by Tomy for the Game Boy Advance. Pilots customise Zoid mechs and battle across a story spanning the Zoids universe.",  summaryEs: "Zoids Legacy es un juego de rol de 2004 desarrollado por Amble y publicado por Tomy para Game Boy Advance. Los pilotos personalizan mechs Zoid y combaten en una historia que recorre el universo Zoids.",  notes: "Matched Decompilation of Zoids Legacy (USA) GBA game.",
  notesEs: "Decompilación que coincide de Zoids Legacy (USA) para GBA.",
};
