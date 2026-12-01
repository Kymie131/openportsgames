import type { Port } from "@/lib/ports/schema";

export const DoshinTheGiant: Port = {
  schema: "port",
  id: "doshin-the-giant",
  title: "Doshin the Giant",
  game: "Doshin the Giant",
  developers: ["break-core"],
  publisher: "Nintendo",
  originalYear: 1999,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/break-core/doshin-gc"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["GameCube"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/Doshin%20the%20Giant%20(Europe)%20(En%2CFr%2CDe%2CEs%2CIt).png",
      alt: "Doshin the Giant gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Nintendo%20-%20GameCube/Named_Boxarts/Doshin%20the%20Giant%20(Europe)%20(En,Fr,De,Es,It).png",
    alt: "Doshin the Giant (box art)",
    credit: "Box art",
  },
  summary: "Doshin the Giant is a god game developed by Param and originally published by RandnetDD for the Nintendo 64's 64DD add-on. It was originally released in Japan in December 1999 as a launch title for 64DD. The game was later ported to the GameCube and published by Nintendo in Japan on March 14, 2002, and Europe on September 20, 2002. The game was never released in North America.",
  summaryEs: "Doshin the Giant es un juego de simulación de dioses de Nintendo para Nintendo 64DD y GameCube. Fue publicado originalmente en Japón el 1 de diciembre de 1999 como uno de los dos títulos de lanzamiento del 64DD. A principios del año siguiente, Media Factory publicó la banda sonora del juego en CD, compuesto por Tatsuhiko Asano. Ambas recibieron críticas positivas.",
  notes: "A WIP matching decompilation of Doshin the Giant (GameCube).",
  notesEs: "Decompilación que coincide de Doshin the Giant (GameCube), en desarrollo.",
};
