import type { Port } from "@/lib/ports/schema";

export const FireEmblemTheSacredStonesFireemblem: Port = {
  schema: "port",
  id: "fire-emblem-the-sacred-stones-fireemblem",
  title: "FIre Emblem: The Sacred Stones",
  game: "FIre Emblem: The Sacred Stones",
  developers: ["FireEmblemUniverse"],
  publisher: "Nintendo",
  originalYear: 2004,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/FireEmblemUniverse/fireemblem8u"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Game Boy Advance"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Snaps/Fire%20Emblem%20-%20The%20Sacred%20Stones%20(USA)%20(Virtual%20Console).png",
      alt: "FIre Emblem: The Sacred Stones gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/1/1e/Fire_Emblem_The_Sacred_Stones.JPG",
    alt: "FIre Emblem: The Sacred Stones (box art)",
    credit: "Wikipedia",
  },
  summary: "Fire Emblem: The Sacred Stones is a tactical role-playing game developed by Intelligent Systems, and published by Nintendo for the Game Boy Advance handheld video game console in 2004 for Japan and 2005 in the West. It is the eighth entry in the Fire Emblem series, the second to be released outside Japan, and the third and final title to be developed for the Game Boy Advance after The Binding Blade and its prequel The Blazing Blade.",
  summaryEs: "Fire Emblem: The Sacred Stones es un videojuego de rol táctico de la saga Fire Emblem, desarrollado por Intelligent Systems y publicado por Nintendo para la consola portátil Game Boy Advance en 2004 en Japón y en 2005 en Occidente. Es la octava entrega de la serie Fire Emblem,[c] la segunda en lanzarse fuera de Japón y el tercer y último título desarrollado para Game Boy Advance tras Fire Emblem: The Binding Blade y su precuela, Fire Emblem, también conocido como Fire Emblem: The Blazing Blade para diferenciarlo de la serie en sí.",
  notes: "Decompilation/disassembly of Fire Emblem: The Sacred Stones.",
  notesEs: "Decompilación/desensamblado de Fire Emblem: The Sacred Stones.",
};
