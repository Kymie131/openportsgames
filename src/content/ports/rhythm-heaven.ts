import type { Port } from "@/lib/ports/schema";

export const RhythmHeaven: Port = {
  schema: "port",
  id: "rhythm-heaven",
  title: "Rhythm Heaven",
  game: "Rhythm Heaven",
  developers: ["patataofcourse"],
  publisher: "Nintendo",
  originalYear: 2008,
  portType: "decompilation",
  genre: "music",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/patataofcourse/rhgold"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo DS"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_DS/master/Named_Snaps/Rhythm%20Heaven%20(USA).png",
      alt: "Rhythm Heaven gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/commons/e/e8/Rhythm_Heaven_Logo.svg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=original",
    alt: "Rhythm Heaven (cover)",
    credit: "Wikipedia",
  },
  summary: "Rhythm Heaven, known as Rhythm Paradise in PAL regions, and Rhythm World in South Korea, is a rhythm game developed and published by Nintendo for the Nintendo DS. It is the second game in Nintendo's Rhythm Heaven series, following the Japan-only Rhythm Tengoku (2006) for the Game Boy Advance. The game was first released in Japan in July 2008, and in North America, Europe, Oceania, and South Korea throughout 2009. It is the first game in the Rhythm Heaven series to be localized outside of Japan.",
  summaryEs: "Rhythm Paradise (Europa), Rhythm Heaven (América) o Rhythm Tengoku Gold, es un videojuego compatible con la consola portátil Nintendo DS. Consiste en una serie de minijuegos o pruebas que tienen como tema principal el ritmo. Hay 50 minijuegos en total. El predecesor de Rhythm paradise es Rhythm tengoku, para la consola Game Boy Advance, pero que solo fue distribuido en Japón. El juego Rhythm paradise está en Europa bajo la marca \"Touch! Generations\"",
  notes: "Decompilation for Rhythm Heaven (Nintendo DS).",
  notesEs: "Decompilación de Rhythm Heaven (Nintendo DS).",
};
