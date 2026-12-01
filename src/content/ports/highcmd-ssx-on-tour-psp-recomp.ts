import type { Port } from "@/lib/ports/schema";

export const highcmdSsxOnTourPspRecomp: Port = {
  schema: "port",
  id: "highcmd-ssx-on-tour-psp-recomp",
  title: "SSX On Tour (PSP recomp)",
  game: "SSX On Tour",
  developers: ["highcmd"],
  publisher: "EA Sports Big",
  originalYear: 2005,
  portType: "recompilation",
  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux"],
  status: "beta",
  release: { version: "0.2.2", date: "2026-10-22" },
  sources: ["https://github.com/highcmd/ssx-on-tour-psp-recomp"],
  license: { spdx: "GPL-2.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation Portable"],
  summary: "SSX on Tour is a 2005 sports video game developed by EA Canada and published by Electronic Arts under the EA Sports BIG label for the GameCube, PlayStation 2, Xbox and PlayStation Portable. It is the fourth title in the SSX series.",
  summaryEs: "SSX on Tour es un videojuego de snowboarding, el 4º título de la serie de juegos SSX para Nintendo GameCube, PlayStation 2, PSP y Xbox. Fue lanzado en Norteamérica el 11 de octubre de 2005 y en el Reino Unido el 21 de octubre de 2005. La versión para la PSP fue lanzada en Reino Unido el 28 de octubre de 2005. A diferencia de su predecesor SSX 3, On Tour no es compatible con versiones anteriores de la Xbox 360.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/highcmd/ssx-on-tour-psp-recomp/releases/download/v0.2.2/SSXLauncher.exe",
      size: "13.7 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_Portable/master/Named_Snaps/SSX%20On%20Tour%20(USA).png",
      alt: "SSX On Tour gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/d/d6/SSX_on_Tour.jpg",
    alt: "SSX On Tour (box art)",
    credit: "Wikipedia",
  },
  notes: "SSX On Tour: static recompilation by highcmd for Windows, Linux. Bring your own copy of the game.",
  notesEs: "SSX On Tour: recompilación estática de highcmd para Windows, Linux. Aporta tu propia copia del juego.",
};
