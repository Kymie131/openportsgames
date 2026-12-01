import type { Port } from "@/lib/ports/schema";

export const SkiesOfArcadiaLegends: Port = {
  schema: "port",
  id: "skies-of-arcadia-legends",
  title: "Skies of Arcadia Legends",
  game: "Skies of Arcadia Legends",
  developers: ["Rainchus"],
  publisher: "Unknown",
  originalYear: 2000,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/Rainchus/SkiesOfArcadiaLegends"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo GameCube"],
  summary: "Skies of Arcadia is a 2000 role-playing video game developed by Overworks and published by Sega for the Dreamcast. Players control Vyse, a young air pirate, and his friends as they attempt to stop the Valuan Empire from reviving ancient weapons with the potential to destroy the world.",
  summaryEs: "Skies of Arcadia, comercializado en Japón como Eternal Arcadia, es un Videojuego de rol desarrollado por Overworks para la Dreamcast y distribuido por Sega en el año 2000. En 2002 se lanzó bajo el nombre Skies Of Arcadia Legends, a modo de versión del director con gráficos mejorados y numerosos extras, para GameCube. Legends también estuvo en desarrollo para PlayStation 2, sin embargo, fue cancelado después del lanzamiento de la versión de GameCube.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Snaps/Skies%20of%20Arcadia%20Legends%20(USA).png",
      alt: "Skies of Arcadia Legends gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/skies-of-arcadia-legends.svg",
    alt: "Skies of Arcadia Legends (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "A matching decompilation of Skies Of Arcadia Legends.",
  notesEs: "Decompilación que coincide de Skies of Arcadia Legends.",
};
