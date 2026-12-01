import type { Port } from "@/lib/ports/schema";

export const MvpBaseball2005: Port = {
  schema: "port",
  id: "mvp-baseball-2005",
  title: "MVP Baseball 2005",
  game: "MVP Baseball 2005",
  developers: ["mitsevox"],
  publisher: "Electronic Arts",
  originalYear: 2005,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/mitsevox/mvp2005"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["GameCube"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/MVP%20Baseball%202005%20(USA).png",
      alt: "MVP Baseball 2005 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/9/97/MVP_Baseball_2005_Coverart.png",
    alt: "MVP Baseball 2005 (cover)",
    credit: "Wikipedia",
  },
  summary: "MVP Baseball 2005 is a 2005 baseball video game developed by EA Canada and published by EA Sports. It features Boston Red Sox left fielder Manny Ramirez on its cover. It is considered by many to be the best baseball video game of all time, and possibly the best sports video game of all time.",
  summaryEs: "MVP Baseball 2005 es un videojuego de acción y aventura publicado por Electronic Arts en 2005.",
  notes: "Decompilation and asset research for MVP Baseball 2005 (GameCube, GV4E69).",
  notesEs: "Decompilación e investigación de recursos de MVP Baseball 2005 (GameCube, GV4E69).",
};
