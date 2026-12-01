import type { Port } from "@/lib/ports/schema";

export const Ssx3: Port = {
  schema: "port",
  id: "ssx-3",
  title: "SSX 3",
  game: "SSX 3",
  developers: ["ssxdecomp"],
  publisher: "EA Sports Big",
  originalYear: 2003,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/ssxdecomp/ssx3"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Xbox"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/SSX%203%20(USA).png",
      alt: "SSX 3 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/4/43/SSX_3_Coverart.png",
    alt: "SSX 3 (box art)",
    credit: "Wikipedia",
  },
  summary: "SSX 3 is a 2003 snowboarding video game developed by EA Canada and published by Electronic Arts under the EA Sports BIG label. The third installment in the SSX series, it was released on October 21, 2003, for the PlayStation 2, Xbox, and GameCube, and was later ported to the Game Boy Advance by Visual Impact on November 11, 2003, and to the Gizmondo by Exient Entertainment on August 31, 2005, as a launch title.",
  summaryEs: "SSX 3 es un videojuego de snowboarding publicado por Electronic Arts y desarrollado por EA Sports BIG, que fue lanzado a finales del 2003. Es la tercera instalación en la serie de juegos SSX, y está aprobado con THX.",
  notes: "Decompilation of SSX 3 (2003).",
  notesEs: "Decompilación de SSX 3 (2003).",
};
