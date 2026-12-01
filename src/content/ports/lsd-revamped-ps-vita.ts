import type { Port } from "@/lib/ports/schema";

export const lsdRevampedPsVita: Port = {
  schema: "port",
  id: "lsd-revamped-ps-vita",
  title: "LSD Revamped (PS Vita)",
  game: "LSD: Dream Emulator",
  developers: ["arielxflores"],
  publisher: "Asmik Ace",
  originalYear: 1998,
  portType: "source-port",
  genre: "simulation",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["psvita"],
  status: "beta",
  release: { version: "1.0", date: "2026-10-18" },
  sources: ["https://github.com/arielxflores/LSDRevamped-Vita"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/arielxflores/LSDRevamped-Vita/releases/download/v1.0/LSDRevamped-Vita-DataBuilder-win64.zip",
      size: "154.6 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/arielxflores/LSDRevamped-Vita/HEAD/docs/screenshots/bright-moon-cottage.png",
      alt: "LSD: Dream Emulator port screenshot",
      credit: "arielxflores/LSDRevamped-Vita",
    },
    {
      src: "https://raw.githubusercontent.com/arielxflores/LSDRevamped-Vita/HEAD/docs/screenshots/flesh-tunnels.png",
      alt: "LSD: Dream Emulator port screenshot",
      credit: "arielxflores/LSDRevamped-Vita",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/a/a9/LSD_Coverart.png",
    alt: "LSD: Dream Emulator (box art)",
    credit: "Wikipedia",
  },
  summary: "LSD: Dream Emulator is a 1998 exploration-adventure game by Asmik Ace Entertainment, released for the PlayStation. In LSD, the player explores surreal environments without any objective. If they touch anything in the environment, such as walls, creatures or objects, they will be warped to another setting. The game was conceived by Japanese artist Osamu Sato, who rejected the idea of games, and wanted to use the PlayStation as a medium for creating contemporary art. The game's concept is based on a dream diary kept by an Asmik Ace employee for over a decade.",
  summaryEs: "El término null, nulo o nil es a menudo utilizado en la computación para hacer referencia a la nada. Su significado y uso varía según el lenguaje de programación.",
  notes: "LSD: Dream Emulator (Asmik Ace, 1998) running on PlayStation Vita through source port. Latest release: v1.0. You need your own copy of the game.",
  notesEs: "LSD: Dream Emulator (Asmik Ace, 1998) en PlayStation Vita mediante port de código. Última release: v1.0. Necesitas tu propia copia del juego.",
};
