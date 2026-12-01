import type { Port } from "@/lib/ports/schema";

export const zelda3dsAndroidTriaevum: Port = {
  schema: "port",
  id: "zelda-3ds-android-triaevum",
  title: "Zelda 3DS Android (TriAevum)",
  game: "The Legend of Zelda: Ocarina of Time 3D",
  developers: ["WINDROID-EMU"],
  publisher: "Nintendo",
  originalYear: 2011,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "1.0.0-android", date: "2026-09-22" },
  sources: ["https://github.com/WINDROID-EMU/RECOMP-ZELDA-3DS-ANDROID"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 3DS"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/WINDROID-EMU/RECOMP-ZELDA-3DS-ANDROID/releases/download/v1.0.0-android/TriAevum-Oot3D-Android-arm64-v8a.apk",
      size: "109.0 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_3DS/master/Named_Snaps/Legend%20of%20Zelda%2C%20The%20-%20Ocarina%20of%20Time%203D%20(USA)%20(En%2CFr%2CEs).png",
      alt: "The Legend of Zelda: Ocarina of Time 3D gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/3/30/The_Legend_of_Zelda_Ocarina_of_Time_3D_box_art.png",
    alt: "The Legend of Zelda: Ocarina of Time 3D (box art)",
    credit: "Wikipedia",
  },
  summary: "The Legend of Zelda: Ocarina of Time 3D is a 2011 action-adventure game developed by Grezzo and published by Nintendo for the Nintendo 3DS handheld game console. A remake of the original 1998 Nintendo 64 game, it features updated graphics, quality of life changes, stereoscopic 3D effects, and mirrored versions of the rearranged dungeons from Ocarina of Time Master Quest. The game was released in June 2011, with a digital release via the Nintendo eShop arriving in 2012.",
  summaryEs: "The Legend of Zelda: Ocarina of Time 3D es un videojuego de acción y aventura publicado por Nintendo en 2011.",
  notes: "The Legend of Zelda: Ocarina of Time 3D (Nintendo, 2011) for Android (static recompilation). Latest release: v1.0.0-android. Needs your own copy of the game.",
  notesEs: "The Legend of Zelda: Ocarina of Time 3D (Nintendo, 2011) para Android (recompilación estática). Última release: v1.0.0-android. Necesita tu propia copia del juego.",
};
