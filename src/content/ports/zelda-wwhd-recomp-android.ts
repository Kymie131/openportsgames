import type { Port } from "@/lib/ports/schema";

export const zeldaWwhdRecompAndroid: Port = {
  schema: "port",
  id: "zelda-wwhd-recomp-android",
  title: "ZeldaWWHDRecompAndroid (GreenNaugahyde)",
  game: "The Legend of Zelda: The Wind Waker HD",
  developers: ["GreenNaugahyde"],
  publisher: "Nintendo",
  originalYear: 2013,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "0.9.9c", date: "2026-11-06" },
  sources: ["https://github.com/GreenNaugahyde/ZeldaWWHDRecompAndroid"],
  license: { spdx: "MPL-2.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Wii U"],
  related: ["zeldawwhdrecompandroid","wind-waker-hd-android-plus","switch-waker-hd"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/GreenNaugahyde/ZeldaWWHDRecompAndroid/releases/download/v0.9.9c/tloz_tww_hd_recomp-0.9.9c.apk",
      size: "73.3 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/GreenNaugahyde/ZeldaWWHDRecompAndroid/HEAD/docs/screenshots/album-pages.jpg",
      alt: "The Legend of Zelda: The Wind Waker HD port screenshot",
      credit: "GreenNaugahyde/ZeldaWWHDRecompAndroid",
    },
    {
      src: "https://raw.githubusercontent.com/GreenNaugahyde/ZeldaWWHDRecompAndroid/HEAD/docs/screenshots/item-ring.jpg",
      alt: "The Legend of Zelda: The Wind Waker HD port screenshot",
      credit: "GreenNaugahyde/ZeldaWWHDRecompAndroid",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/7/79/The_Legend_of_Zelda_The_Wind_Waker.jpg",
    alt: "The Legend of Zelda: The Wind Waker HD (box art)",
    credit: "Wikipedia",
  },
  summary: "The Legend of Zelda: The Wind Waker is a 2002 action-adventure game developed and published by Nintendo for the GameCube. An installment in The Legend of Zelda series, it was released in Japan on December 13, 2002, in North America on March 23, 2003, and in Europe on May 2, 2003.",
  summaryEs: "The Legend of Zelda: The Wind Waker HD es un videojuego de acción y aventura publicado por Nintendo en 2013.",
  notes: "The Legend of Zelda: The Wind Waker HD (Wii U, 2013) recompiled for Android. Bring your own game. Latest release: v0.9.4.",
  notesEs: "The Legend of Zelda: The Wind Waker HD (Wii U, 2013) recompilado para Android. Aporta tu propio juego. Última release: v0.9.4.",
};
