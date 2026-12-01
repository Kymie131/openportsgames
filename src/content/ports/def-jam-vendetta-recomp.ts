import type { Port } from "@/lib/ports/schema";

export const defJamVendettaRecomp: Port = {
  schema: "port",
  id: "def-jam-vendetta-recomp",
  title: "Def Jam Vendetta Recompiled",
  game: "Def Jam Vendetta",
  developers: ["jcsix694"],
  publisher: "EA Sports BIG",
  originalYear: 2003,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "stable",
  release: { version: "0.4.1", date: "2026-10-17" },
  sources: ["https://github.com/jcsix694/def-jam-vendetta-recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-21",
  originalSystems: ["PlayStation 2"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/jcsix694/def-jam-vendetta-recomp/releases/download/v0.6.2/Def-Jam-Vendetta-Recompiled-Windows.zip",
      size: "130.5 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/Def%20Jam%20-%20Vendetta%20(USA).png",
      alt: "Def Jam Vendetta gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/f/f7/Def_Jam_Vendetta_-_Front_Cover_-_NTSC_-_Gamecube.jpg",
    alt: "Def Jam Vendetta (box art)",
    credit: "Wikipedia",
  },
  summary: "Def Jam Vendetta is a 3D professional wrestling fighting video game developed by AKI Corporation and EA Canada and published by Electronic Arts under the EA Sports BIG label. It was released for the GameCube and PlayStation 2 in April 2003. The game is the first main installment in EA's Def Jam-licensed hip-hop video game series. It was the publisher's first attempt at a wrestling video game since WCW Backstage Assault.",
  summaryEs: "Def Jam Vendetta es un videojuego de 2003 sobre la lucha libre profesional en donde se incorporan el hip hop. Fue lanzado para la PlayStation 2 y el GameCube el 2003 y según algunos criterios este fue el primer videojuego de lucha libre de EA. El motor del juego fue originalmente diseñado para su uso en una secuela de EA WCW Mayhem, pero EA pierde la licencia WCW cuando la empresa de lucha libre fue comprado por la World Wrestling Entertainment en 2001. Hasta ahora, tan solo se han presentado dos secuelas; Def Jam: Fight For NY en 2004 y Def Jam: Icon en 2007.",
  notes: "Native Windows port of the first Def Jam fighting game, rebuilt from the PlayStation 2 version. You need your own copy of the game disc.",
  notesEs: "Port nativo para Windows del primer juego de lucha de Def Jam, reconstruido desde la versión de PlayStation 2. Necesitas tu propia copia del disco.",
};
