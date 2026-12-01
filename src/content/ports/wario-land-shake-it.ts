import type { Port } from "@/lib/ports/schema";

export const WarioLandShakeIt: Port = {
  schema: "port",
  id: "wario-land-shake-it",
  title: "Wario Land: Shake It!",
  game: "Wario Land: Shake It!",
  developers: ["Swiftshine"],
  publisher: "Nintendo",
  originalYear: 2008,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/Swiftshine/wlsi"],
  license: { spdx: "CC0-1.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Wii"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii/master/Named_Snaps/Wario%20Land_%20Shake%20It!%20(USA).png",
      alt: "Wario Land: Shake It! gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/3/3a/Wario_Land_Shake_It%21_Box_Art.png",
    alt: "Wario Land: Shake It! (box art)",
    credit: "Wikipedia",
  },
  summary: "Wario Land: Shake It!, known in Europe as Wario Land: The Shake Dimension and in Japan as Wario Land Shake, is a 2008 platform game developed by Good-Feel and published by Nintendo for the Wii, with animation produced by Production I.G. The game is the sixth installment in the Wario Land series, and is part of the Wario franchise. It follows Wario as he enters the Shake Dimension with the goal of obtaining the Bottomless Coin Sack, which provides an endless supply of coins.",
  summaryEs: "Wario Land: The Shake Dimension, conocido como Wario Land: Shake It! en Norteamérica y como Wario Land: Shake en Japón, es un videojuego de plataformas desarrollado por Good Feel Inc. en 2008 y distribuido por Nintendo para la consola Wii. Este juego es el sexto de la saga Wario Land y el primero fuera de las consolas portátiles.",
  notes: "Wario Land: Shake It! decompilation.",
  notesEs: "Decompilación de Wario Land: Shake It!",
};
