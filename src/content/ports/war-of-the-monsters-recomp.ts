import type { Port } from "@/lib/ports/schema";

export const warOfTheMonstersRecomp: Port = {
  schema: "port",
  id: "war-of-the-monsters-recomp",
  title: "War of the Monsters Recompiled",
  game: "War of the Monsters",
  developers: ["yanm1103"],
  publisher: "Sony Computer Entertainment",
  originalYear: 2005,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: "0.2.2", date: "2026-11-10" },
  sources: ["https://github.com/yanm1103/War_of_the_Monsters_recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation 2"],
  summary: "War of the Monsters is a fighting video game developed by Incog Inc. Entertainment and published by Sony Computer Entertainment for the PlayStation 2. Santa Monica Studio assisted on development, The game was released on the PlayStation 2 in January 2003 in North America and in April in Europe.",
  summaryEs: "War of the Monsters es un videojuego de lucha para PlayStation 2 desarrollado por Incog Inc. Entertainment y publicado por Sony Computer Entertainment. Santa Monica Studio ayudó en el desarrollo. El juego se lanzó en PlayStation 2 en enero de 2003 en Norteamérica y en abril en Europa. Para PlayStation 4 fue lanzado en diciembre de 2015.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/yanm1103/War_of_the_Monsters_recomp/releases/download/v0.2.2/WotM-v0.2.2-win64.zip",
      size: "89.8 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/yanm1103/War_of_the_Monsters_recomp/releases/download/v0.2.2/WotM-v0.2.2-win64-compat.zip",
      size: "89.7 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/yanm1103/War_of_the_Monsters_recomp/HEAD/docs/screenshots/2026-10-10/2026-10-10_fase_em_aramado_monstros_e_helicopteros.png",
      alt: "War of the Monsters port screenshot",
      credit: "yanm1103/War_of_the_Monsters_recomp",
    },
    {
      src: "https://raw.githubusercontent.com/yanm1103/War_of_the_Monsters_recomp/HEAD/docs/screenshots/2026-10-10/alpha_4800.png",
      alt: "War of the Monsters port screenshot",
      credit: "yanm1103/War_of_the_Monsters_recomp",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Boxarts/War%20of%20the%20Monsters%20(USA).png",
    alt: "War of the Monsters (box art)",
    credit: "libretro",
  },
  notes: "Work-in-progress static recompilation of War of the Monsters (PS2) with quality-of-life fixes and new features. Bring your own disc.",
  notesEs: "Recompilación estática en curso de War of the Monsters (PS2), con mejoras de calidad de vida y funciones nuevas. Aporta tu propio disco.",
};
