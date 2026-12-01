import type { Port } from "@/lib/ports/schema";

export const NflStreet2: Port = {
  schema: "port",
  id: "nfl-street-2",
  title: "NFL Street 2",
  game: "NFL Street 2",
  developers: ["mitsevox"],
  publisher: "Electronic Arts",
  originalYear: 2004,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/mitsevox/nflstreet2"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["GameCube"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/NFL%20Street%202%20(USA).png",
      alt: "NFL Street 2 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20GameCube/Named_Boxarts/NFL%20Street%202%20(Europe).png",
    alt: "NFL Street 2 (box art)",
    credit: "Box art",
  },
  summary: "NFL Street 2 is an American football video game developed by EA Tiburon and published by Electronic Arts under the EA Sports BIG label. It was originally released for the PlayStation 2, GameCube and Xbox on December 26, 2004. It features then-New York Giants tight end Jeremy Shockey and rapper Xzibit on the cover. The game is compatible with Madden NFL 06, as players can import their Own The City players to it.",
  summaryEs: "NFL Street 2 es un videojuego de acción y aventura publicado por Electronic Arts en 2004.",
  notes: "Decompilation and asset research for NFL Street 2 (GameCube, GN7E69).",
  notesEs: "Decompilación e investigación de recursos de NFL Street 2 (GameCube, GN7E69).",
};
