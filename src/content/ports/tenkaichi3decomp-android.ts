import type { Port } from "@/lib/ports/schema";

export const tenkaichi3decompAndroid: Port = {
  schema: "port",
  id: "tenkaichi3decomp-android",
  title: "Tenkaichi3Decomp Android",
  game: "Dragon Ball Z: Budokai Tenkaichi 3",
  developers: ["dfdx047"],
  publisher: "Bandai Namco",
  originalYear: 2007,
  portType: "decompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "1.0.1", date: "2026-11-11" },
  sources: ["https://github.com/dfdx047/Tenkaichi3DecompAndroid"],
  license: { spdx: "AGPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 2"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/dfdx047/Tenkaichi3DecompAndroid/releases/download/android-v1.0.1/DragonRage-1.0.1.apk",
      size: "28.0 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/Dragon%20Ball%20Z%20-%20Budokai%20Tenkaichi%203%20(USA)%20(En%2CJa).png",
      alt: "Dragon Ball Z: Budokai Tenkaichi 3 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation%202/Named_Boxarts/Dragon%20Ball%20Z%20-%20Budokai%20Tenkaichi%203%20(Europe,%20Australia)%20(En,Fr,De,Es,It).png",
    alt: "Dragon Ball Z: Budokai Tenkaichi 3 (box art)",
    credit: "Box art",
  },
  summary: "Dragon Ball Z: Budokai Tenkaichi 3 is a fighting game published by Bandai Namco Entertainment in 2007.",
  summaryEs: "Dragon Ball Z: Budokai Tenkaichi 3 es un videojuego de acción y lucha en 3D desarrollado por Spike y publicado por Atari en Norteamérica y por Namco Bandai en Europa y Japón para PlayStation 2 y Wii. La versión para PlayStation 2 salió a la venta en Norteamérica y Europa el 9 y el 13 de noviembre de 2007, respectivamente. El lanzamiento de la de Wii tuvo lugar el 3 de diciembre de 2007 en los Estados Unidos y el 15 de febrero de 2008 en el Reino Unido. En Japón, ambas adaptaciones debutaron el 4 de octubre de 2007.",
  notes: "Dragon Ball Z: Budokai Tenkaichi 3 (Bandai Namco, 2007) for Android (decompilation). Latest release: android-v0.7.3. Needs your own copy of the game.",
  notesEs: "Dragon Ball Z: Budokai Tenkaichi 3 (Bandai Namco, 2007) para Android (decompilación). Última release: android-v0.7.3. Necesita tu propia copia del juego.",
};
