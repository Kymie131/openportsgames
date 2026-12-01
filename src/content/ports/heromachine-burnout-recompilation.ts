import type { Port } from "@/lib/ports/schema";

export const heromachineBurnoutRecompilation: Port = {
  schema: "port",
  id: "heromachine-burnout-recompilation",
  title: "Burnout",
  game: "Burnout",
  developers: ["Heromachine"],
  publisher: "Unknown",
  originalYear: 2002,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.1.0", date: "2026-10-14" },
  sources: ["https://github.com/Heromachine/Burnout-Recompilation"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Xbox"],
  summary: "Burnout is a 2001 racing video game developed by Criterion Games and published by Acclaim Entertainment. It was released for the PlayStation 2 in 2001 and GameCube and Xbox in 2002. It is the first instalment in the Burnout series.",
  summaryEs: "Burnout es un videojuego de carreras de 2001 desarrollado por Criterion Games y distribuido por Acclaim Entertainment para la PlayStation 2, Xbox y GameCube. La versión de PlayStation 2 fue lanzada en Norteamérica el 1 de noviembre de 2001, y el 16 de noviembre en Europa. La versión de GameCube fue lanzada en Norteamérica el 29 de abril de 2002, y el 3 de mayo en Europa. La versión de Xbox fue lanzada en Norteamérica el 30 de abril de 2002, y el 5 de mayo en Europa.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Heromachine/Burnout-Recompilation/releases/download/v0.1.0/Burnout-Recompilation-v0.1.0-windows-x64.zip",
      size: "136.9 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Burnout%20(USA).png",
      alt: "Burnout gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4453600/debb8c4cae0da4901374226c8f851222f43ce630/header.jpg?t=1787899125",
    alt: "Burnout (Steam header)",
    credit: "Steam",
  },
  notes: "Burnout: static recompilation by Heromachine for Windows. Bring your own copy of the game.",
  notesEs: "Burnout: recompilación estática de Heromachine para Windows. Aporta tu propia copia del juego.",
};
