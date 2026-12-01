import type { Port } from "@/lib/ports/schema";

export const windWakerHdAndroidPlus: Port = {
  schema: "port",
  id: "wind-waker-hd-android-plus",
  title: "Wind Waker HD Recompiled for Android (Plus)",
  game: "The Legend of Zelda: The Wind Waker HD",
  developers: ["Nycolazs"],
  publisher: "Nintendo",
  originalYear: 2013,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "1.14", date: "2026-10-23" },
  sources: ["https://github.com/Nycolazs/WindWakerHD-Android-Plus"],
  license: { spdx: "MPL-2.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Wii U"],
  related: ["zeldawwhdrecompandroid","switch-waker-hd","wind-waker-hd-recomp"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/Nycolazs/WindWakerHD-Android-Plus/releases/download/v1.14/WindWakerHD-Android-Plus-v1.14.apk",
      size: "62.6 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/Nycolazs/WindWakerHD-Android-Plus/HEAD/docs/screenshots/01-outset-touch-controls.jpg",
      alt: "The Legend of Zelda: The Wind Waker HD port screenshot",
      credit: "Nycolazs/WindWakerHD-Android-Plus",
    },
    {
      src: "https://raw.githubusercontent.com/Nycolazs/WindWakerHD-Android-Plus/HEAD/docs/screenshots/02-windfall.jpg",
      alt: "The Legend of Zelda: The Wind Waker HD port screenshot",
      credit: "Nycolazs/WindWakerHD-Android-Plus",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/7/79/The_Legend_of_Zelda_The_Wind_Waker.jpg",
    alt: "The Legend of Zelda: The Wind Waker HD (box art)",
    credit: "Wikipedia",
  },
  summary: "The Legend of Zelda: The Wind Waker is a 2002 action-adventure game developed and published by Nintendo for the GameCube. An installment in The Legend of Zelda series, it was released in Japan on December 13, 2002, in North America on March 23, 2003, and in Europe on May 2, 2003.",
  summaryEs: "The Legend of Zelda: The Wind Waker HD es un videojuego de acción y aventura publicado por Nintendo en 2013.",
  notes: "The Legend of Zelda: The Wind Waker HD running natively on Android phones and tablets: the game's PowerPC code becomes native ARM64 and its graphics run on Vulkan. Adds a built-in Brazilian Portuguese translation, HUD editor, .wua support and controller gyro. Bring your own game. Latest release: v1.11.1.",
  notesEs: "The Legend of Zelda: The Wind Waker HD funcionando de forma nativa en móviles y tablets Android: el código PowerPC pasa a ARM64 nativo y sus gráficos corren en Vulkan. Añade traducción al portugués de Brasil, editor de HUD, soporte .wua y giroscopio de mando. Aporta tu propio juego. Última release: v1.11.1.",
};
