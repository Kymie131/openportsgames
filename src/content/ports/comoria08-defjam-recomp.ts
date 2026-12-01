import type { Port } from "@/lib/ports/schema";

export const comoria08DefjamRecomp: Port = {
  schema: "port",
  id: "comoria08-defjam-recomp",
  title: "Def Jam: Fight for NY",
  game: "Def Jam: Fight for NY",
  developers: ["comoria08"],
  publisher: "EA",
  originalYear: 2004,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.2.0", date: "2026-11-01" },
  sources: ["https://github.com/comoria08/defjam_recomp"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Xbox"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/comoria08/defjam_recomp/releases/download/v1.2.0/DJFFNY.exe",
      size: "2.9 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Def%20Jam%20-%20Fight%20for%20NY%20(USA).png",
      alt: "Def Jam: Fight for NY gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/3/3a/Def_Jam_Fight_for_NY.jpg",
    alt: "Def Jam: Fight for NY (box art)",
    credit: "Wikipedia",
  },
  summary: "Def Jam: Fight for NY is a 3D fighting video game developed by AKI Corporation and EA Canada and published by EA Games. It was released for the GameCube, PlayStation 2, and Xbox on September 21, 2004. The game is the second main installment in EA's Def Jam-licensed hip-hop video game series, and the direct sequel to Def Jam Vendetta. It was ported to the PlayStation Portable under the title Def Jam Fight for NY: The Takeover in 2006, and was followed up by Def Jam: Icon in 2007.",
  summaryEs: "Def Jam: Fight for NY es un videojuego desarrollado por EA en colaboración con THX, cuyo juego es basado en la lucha callejera. Este juego de lucha también incorpora cantantes y actores famosos como por ejemplo Snoop Dogg, Sean Paul, Ice-T, Xzibit, Danny Trejo, etc. Se tenía planeada una versión para Game Boy Advance pero esta terminó siendo cancelada.",
  notes: "Def Jam: Fight for NY: static recompilation by comoria08 for Windows. Bring your own copy of the game.",
  notesEs: "Def Jam: Fight for NY: recompilación estática de comoria08 para Windows. Aporta tu propia copia del juego.",
};
