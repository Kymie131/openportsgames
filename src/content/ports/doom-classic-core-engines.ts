import type { Port } from "@/lib/ports/schema";

export const doomClassicCoreEngines: Port = {
  schema: "port",
  id: "doom-classic-core-engines",
  title: "Doom (Classic Core Engines)",
  game: "Doom",
  developers: ["sandstranger"],
  publisher: "id Software",
  originalYear: 1993,
  portType: "source-port",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "3.6.0", date: "2026-11-11" },
  sources: ["https://github.com/sandstranger/com.mobilerpgpack.phone"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["MS-DOS","Super Nintendo","PlayStation"],
  downloads: [
    {
      label: "Android arm64",
      url: "https://github.com/sandstranger/com.mobilerpgpack.phone/releases/download/3.6.0/Classic_Core_fdroid_release_arm64-v8a_v3.6.0_b142_2026_11_11_15_18.apk",
      size: "152.0 MB",
    },
    {
      label: "Android armv7",
      url: "https://github.com/sandstranger/com.mobilerpgpack.phone/releases/download/3.6.0/Classic_Core_fdroid_release_armeabi-v7a_v3.6.0_b142_2026_11_11_15_18.apk",
      size: "151.4 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/sandstranger/com.mobilerpgpack.phone/HEAD/fastlane/metadata/android/en-US/images/phoneScreenshots/1.png",
      alt: "Doom port screenshot",
      credit: "sandstranger/com.mobilerpgpack.phone",
    },
    {
      src: "https://raw.githubusercontent.com/sandstranger/com.mobilerpgpack.phone/HEAD/fastlane/metadata/android/en-US/images/phoneScreenshots/2.png",
      alt: "Doom port screenshot",
      credit: "sandstranger/com.mobilerpgpack.phone",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/5/57/Doom_cover_art.jpg",
    alt: "Doom (box art)",
    credit: "Wikipedia",
  },
  summary: "Doom is a 1993 first-person shooter game developed and published by id Software for MS-DOS. It is the first installment in the Doom franchise. The player assumes the role of a space marine, later unofficially referred to as Doomguy, fighting through hordes of undead humans and invading demons. The game begins on the moons of Mars and finishes in hell, with the player traversing each level to find its exit or defeat its final boss. It is an early example of 3D graphics in video games, and has enemies and objects as 2D images, a technique sometimes referred to as 2.5D graphics.",
  summaryEs: "Doom es un videojuego de disparos en primera persona desarrollado y publicado por id Software. Lanzado el 10 de diciembre de 1993 para DOS, es la primera entrega de la franquicia Doom. El jugador asume el papel de un marine espacial, más tarde conocido extraoficialmente como Doomguy, que lucha contra hordas de humanos no muertos y demonios invasores. El juego comienza en las lunas de Marte y termina en el infierno, y el jugador atraviesa cada nivel para encontrar la salida o derrotar a su jefe final.",
  notes: "Doom (id Software, 1993) for Android (source port). Latest release: 3.5.0. Needs your own copy of the game (DOOM.WAD).",
  notesEs: "Doom (id Software, 1993) para Android (port de código). Última release: 3.5.0. Necesita tu propia copia del juego.",
};
