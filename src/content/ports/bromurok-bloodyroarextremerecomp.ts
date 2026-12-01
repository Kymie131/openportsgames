import type { Port } from "@/lib/ports/schema";

export const bromurokBloodyroarextremerecomp: Port = {
  schema: "port",
  id: "bromurok-bloodyroarextremerecomp",
  title: "Bloody Roar Extreme (Bloody Roar Extreme - XBE Recomp)",
  game: "Bloody Roar Extreme",
  developers: ["bromurok"],
  publisher: "Unknown",
  originalYear: 2002,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.0.4", date: "2026-10-21" },
  sources: ["https://github.com/bromurok/BloodyRoarExtremeRecomp"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Xbox"],
  summary: "Bloody Roar Extreme is a fighting game developed by Eighting as the fourth entry in their Bloody Roar series. It was released in 2002 for the GameCube, and later ported to Xbox in 2003. In North America, the GameCube version was released under the name Bloody Roar: Primal Fury.",
  summaryEs: "Bloody Roar Extreme, o Bloody Roar: Primal Fury como se conoce fuera de su lanzamiento de Japón para GameCube, es un videojuego de lucha desarrollado por Eighting lanzado en 2002 para GameCube. Más tarde fue portado al Xbox bajo el apodo original Bloody Roar Extreme en 2003.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/bromurok/BloodyRoarExtremeRecomp/releases/download/v.1.0.5/bloodyextreme.rar",
      size: "17.4 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Bloody%20Roar%20Extreme%20(USA).png",
      alt: "Bloody Roar Extreme gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Microsoft%20-%20Xbox/Named_Boxarts/Bloody%20Roar%20Extreme%20(USA).png",
    alt: "Bloody Roar Extreme (box art)",
    credit: "libretro",
  },
  notes: "Bloody Roar Extreme: static recompilation by bromurok for Windows. Bring your own copy of the game.",
  notesEs: "Bloody Roar Extreme: recompilación estática de bromurok para Windows. Aporta tu propia copia del juego.",
};
