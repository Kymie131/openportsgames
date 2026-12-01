import type { Port } from "@/lib/ports/schema";

export const nhlHockey94Pc: Port = {
  schema: "port",
  id: "nhl-hockey-94-pc",
  title: "NHL Hockey '94 (PC)",
  game: "NHL '94",
  developers: ["Mhopkinsinc"],
  publisher: "Electronic Arts",
  originalYear: 1993,
  portType: "recompilation",
  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/Mhopkinsinc/NHL94Recomp"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Sega Mega Drive / Genesis"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sega_-_Mega_Drive_-_Genesis/master/Named_Snaps/NHL%20'94%20(USA%2C%20Europe).png",
      alt: "NHL '94 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/4/40/NHL_%2794_Cover.jpg",
    alt: "NHL '94 (box art)",
    credit: "Wikipedia",
  },
  summary: "NHL '94 is an ice hockey game by EA Sports released for the Genesis, Super NES. and MS-DOS in 1993, then the Sega CD in 1994. The MS-DOS version is titled NHL Hockey, without the \"'94\" in the title. It is the third game in the NHL series and the first in the series to be officially licensed by both the National Hockey League (NHL) and the NHL Players' Association (NHLPA). NHL '94 launched to critical acclaim. It is often considered among the greatest sports video games and is widely considered the greatest hockey game of all time.",
  summaryEs: "NHL '94 es un videojuego de deportes publicado por EA Sports en 1993.",
  notes: "NHL '94 (Electronic Arts, 1993) running on Windows through static recompilation. You need your own copy of the game.",
  notesEs: "NHL '94 (Electronic Arts, 1993) en Windows mediante recompilación estática. Necesitas tu propia copia del juego.",
};
