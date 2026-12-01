import type { Port } from "@/lib/ports/schema";

export const quakeIiClassicCoreEngines: Port = {
  schema: "port",
  id: "quake-ii-classic-core-engines",
  title: "Quake II (Classic Core Engines)",
  game: "Quake II",
  developers: ["sandstranger"],
  publisher: "id Software",
  originalYear: 1997,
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
  originalSystems: ["PlayStation","Windows"],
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
      alt: "Quake II port screenshot",
      credit: "sandstranger/com.mobilerpgpack.phone",
    },
    {
      src: "https://raw.githubusercontent.com/sandstranger/com.mobilerpgpack.phone/HEAD/fastlane/metadata/android/en-US/images/phoneScreenshots/2.png",
      alt: "Quake II port screenshot",
      credit: "sandstranger/com.mobilerpgpack.phone",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/b/b5/Quake2box.jpg",
    alt: "Quake II (box art)",
    credit: "Wikipedia",
  },
  summary: "Quake II is a 1997 first-person shooter game developed by id Software and published by Activision. It is the second installment of the Quake series, following Quake. Developed over the course of a year, Quake II was released on December 9, 1997. In contrast to the first game, which featured a combination of science fiction and fantasy elements, Quake II entirely drops the latter elements and is set during humankind's war against a rogue alien race known as the Strogg, half-mutant half-machine creatures whose homeplanet, Stroggos, is the target of the humans' invasion force.",
  summaryEs: "Quake II es un videojuego de disparos en primera persona desarrollado por id Software y distribuido por Activision en 1997. Aunque usa el nombre de Quake, también de id Software y es considerado, de hecho como su secuela, su historia se aparta totalmente del ambiente mítico-medieval visto en Quake para adentrarse en la ciencia ficción",
  notes: "Quake II (id Software, 1997) for Android (source port). Latest release: 3.5.0. Needs your own copy of the game (baseq2 folder).",
  notesEs: "Quake II (id Software, 1997) para Android (port de código). Última release: 3.5.0. Necesita tu propia copia del juego.",
};
