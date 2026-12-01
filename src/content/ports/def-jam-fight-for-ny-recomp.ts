import type { Port } from "@/lib/ports/schema";

export const defJamFightForNyRecomp: Port = {
  schema: "port",
  id: "def-jam-fight-for-ny-recomp",
  title: "Def Jam: Fight for NY — Recompiled",
  game: "Def Jam: Fight for NY",
  developers: ["vyanhursky"],
  publisher: "EA",
  originalYear: 2004,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "macos", "linux"],
  status: "beta",
  release: { version: "1.0.0-beta.2", date: "2026-11-05" },
  sources: ["https://github.com/vyanhursky/DefJamFFNY-recomp"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Xbox"],
  downloads: [
    {
      label: "Linux",
      url: "https://github.com/vyanhursky/DefJamFFNY-recomp/releases/download/v1.1.1/DefJamRecompiled-1.1.1-linux-x86_64.AppImage",
      size: "195.0 MB",
    },
    {
      label: "macOS",
      url: "https://github.com/vyanhursky/DefJamFFNY-recomp/releases/download/v1.1.1/DefJamRecompiled-1.1.1-macos-arm64.zip",
      size: "68.3 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/vyanhursky/DefJamFFNY-recomp/releases/download/v1.1.1/DefJamRecompiled-1.1.1-windows-x64.exe",
      size: "63.2 MB",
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
  notes:
    "Def Jam: Fight for NY (original Xbox) recompiled to a native port for Windows, macOS and Linux (including Steam Deck), Direct3D 11 / Vulkan. Unofficial fan port; it needs your own game dump. Latest release: v0.9.3.",
  notesEs:
    "Def Jam: Fight for NY (Xbox original) recompilado a un port nativo para Windows, macOS y Linux (incluido Steam Deck), Direct3D 11 / Vulkan. Port fan no oficial; necesita tu propio volcado del juego. Última release: v0.9.3.",
};
