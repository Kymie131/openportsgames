import type { Port } from "@/lib/ports/schema";

export const crashBandicoot2Pc: Port = {
  schema: "port",
  id: "crash-bandicoot-2-pc",
  title: "Crash Bandicoot 2 (PC)",
  game: "Crash Bandicoot 2: Cortex Strikes Back",
  developers: ["omegakatana92"],
  publisher: "Sony Computer Entertainment",
  originalYear: 1997,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.0.0", date: "2026-09-03" },
  sources: ["https://github.com/omegakatana92/CrashBandicoot2Recomp"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/omegakatana92/CrashBandicoot2Recomp/releases/download/v1.0.0/Crash_Bandicoot_2_Recomp_Windows.zip",
      size: "6.8 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Crash%20Bandicoot%202%20-%20Cortex%20Strikes%20Back%20(USA).png",
      alt: "Crash Bandicoot 2: Cortex Strikes Back gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/e/e6/Crash_Bandicoot_2_Cortex_Strikes_Back_Game_Cover.jpg",
    alt: "Crash Bandicoot 2: Cortex Strikes Back (box art)",
    credit: "Wikipedia",
  },
  summary: "Crash Bandicoot 2: Cortex Strikes Back is a 1997 platform game developed by Naughty Dog and published by Sony Computer Entertainment for the PlayStation. It is a sequel to Crash Bandicoot (1996), and is part of the Crash Bandicoot series. Taking place on a fictional group of islands near Australia, Crash Bandicoot 2 follows the adventures of the anthropomorphic bandicoot named Crash. Crash is abducted by series villain Doctor Neo Cortex, who tricks him into thinking he wants to save the world. Crash is thrust into several parts of N.",
  summaryEs: "Crash Bandicoot 2: Cortex Strikes Back es un videojuego de plataformas desarrollado por Naughty Dog y publicado por Sony Computer Entertainment para PlayStation. Es la secuela de Crash Bandicoot (1996), y forma parte de la serie homónima.",
  notes: "Crash Bandicoot 2: Cortex Strikes Back (Sony Computer Entertainment, 1997) running on Windows through static recompilation. Latest release: v1.0.0. You need your own copy of the game.",
  notesEs: "Crash Bandicoot 2: Cortex Strikes Back (Sony Computer Entertainment, 1997) en Windows mediante recompilación estática. Última release: v1.0.0. Necesitas tu propia copia del juego.",
};
