import type { Port } from "@/lib/ports/schema";

export const shaolinMonksAndroid: Port = {
  schema: "port",
  id: "shaolin-monks-android",
  title: "Mortal Kombat: Shaolin Monks (Android)",
  game: "Mortal Kombat: Shaolin Monks",
  developers: ["RanggaCasper"],
  publisher: "Midway Games",
  originalYear: 2005,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "0.2", date: "2026-10-21" },
  sources: ["https://github.com/RanggaCasper/ShaolinMonks-Android"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-22",
  originalSystems: ["Xbox"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/RanggaCasper/ShaolinMonks-Android/releases/download/v1.1.2/ShaolinMonks-1.1.2.apk",
      size: "30.5 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Mortal%20Kombat%20-%20Shaolin%20Monks%20(USA).png",
      alt: "Mortal Kombat: Shaolin Monks gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/2/29/PS2MKSM.JPG",
    alt: "Mortal Kombat: Shaolin Monks (box art)",
    credit: "Wikipedia",
  },
  summary: "Mortal Kombat: Shaolin Monks is a 2005 action-adventure game developed and published by Midway for the PlayStation 2 and Xbox. A spin-off of the Mortal Kombat franchise, it is a retelling of the events of Mortal Kombat II (1993). Players control the eponymous Shaolin monks Liu Kang and Kung Lao in either single player or cooperative play as they protect Earthrealm from the forces of Outworld.",
  summaryEs: "Mortal Kombat: Shaolin Monks es un videojuego beat 'em up de acción y aventuras desarrollado y publicado por Midway para la PlayStation 2 y Xbox en 2005. El tercer spin-off de la franquicia Mortal Kombat, es un recuento de los eventos del segundo juego, comenzando después del final del primero. El juego se centra en los epónimos monjes Shaolin: Liu Kang y Kung Lao, en sus aventuras por los reinos en un intento de detener los planes de Shang Tsung de dominar el reino de la Tierra.",
  notes: "Android arm64 port of Mortal Kombat: Shaolin Monks (Xbox) via XboxXBE-Recomp, with Vulkan, touch/gamepad controls and CRT/FXAA filters. Bring your own disc image.",
  notesEs: "Port arm64 para Android de Mortal Kombat: Shaolin Monks (Xbox) con XboxXBE-Recomp, Vulkan, controles táctiles o mando y filtros CRT/FXAA. Aporta tu propio volcado del disco.",
};
