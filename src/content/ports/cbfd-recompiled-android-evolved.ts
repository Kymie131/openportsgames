import type { Port } from "@/lib/ports/schema";

export const cbfdRecompiledAndroidEvolved: Port = {
  schema: "port",
  id: "cbfd-recompiled-android-evolved",
  title: "CBFD Recompiled Android Evolved",
  game: "Conker's Bad Fur Day",
  developers: ["codepdbh"],
  publisher: "Rare",
  originalYear: 2001,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "0.2.16", date: "2026-11-04" },
  sources: ["https://github.com/codepdbh/CBFD-Recompiled-Android-Evolved"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  downloads: [
    {
      label: "Android armv7",
      url: "https://github.com/codepdbh/CBFD-Recompiled-Android-Evolved/releases/download/android-v0.2.16/ConkerRecompiled-Android-v0.2.16-armeabi-v7a.apk",
      size: "13.6 MB",
    },
    {
      label: "Android arm64",
      url: "https://github.com/codepdbh/CBFD-Recompiled-Android-Evolved/releases/download/android-v0.2.16/ConkerRecompiled-Android-v0.2.16-arm64-v8a.apk",
      size: "12.4 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Conker's%20Bad%20Fur%20Day%20(USA).png",
      alt: "Conker's Bad Fur Day gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/9/99/Conkersbfdbox.jpg",
    alt: "Conker's Bad Fur Day (box art)",
    credit: "Wikipedia",
  },
  summary: "Conker's Bad Fur Day is a 2001 platform game developed by Rare for the Nintendo 64. It is the second installment in the Conker series, after Conker's Pocket Tales (1999). The game follows Conker, a greedy, hard-drinking red squirrel who must return home to his girlfriend, Berri, after an evening of heavily drinking at the local pub. Most of the game requires the player to complete a linear sequence of challenges that involve jumping over obstacles, solving puzzles, and fighting enemies. In the multiplayer mode, up to four players can compete against each other in seven different game types.",
  summaryEs: "Conker's Bad Fur Day es un videojuego de plataformas de 2001 desarrollado y publicado por Rare para Nintendo 64. La historia sigue a Conker, una ardilla roja codiciosa y alcohólica que debe regresar a su casa con su novia Berry. La mayor parte del juego requiere que el jugador complete una secuencia lineal de desafíos que implican saltar obstáculos, resolver acertijos y luchar contra enemigos. También se incluye un modo multijugador en el que hasta cuatro jugadores pueden competir entre sí en siete tipos de juegos diferentes.",
  notes: "Conker's Bad Fur Day (Rare, 2001) for Android (static recompilation). Latest release: android-v0.2.15. Needs your own copy of the game.",
  notesEs: "Conker's Bad Fur Day (Rare, 2001) para Android (recompilación estática). Última release: android-v0.2.15. Necesita tu propia copia del juego.",
};
