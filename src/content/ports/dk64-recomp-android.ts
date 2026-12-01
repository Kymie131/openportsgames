import type { Port } from "@/lib/ports/schema";

export const dk64RecompAndroid: Port = {
  schema: "port",
  id: "dk64-recomp-android",
  title: "Donkey Kong 64 (Android)",
  game: "Donkey Kong 64",
  developers: ["deivid22srk"],
  publisher: "Nintendo",
  originalYear: 1999,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "alpha",
  release: { version: "1.0.3-android-r7", date: "2026-09-05" },
  sources: ["https://github.com/deivid22srk/dk64-recomp-android"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  related: ["dk64-recompiled"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/deivid22srk/dk64-recomp-android/releases/download/v1.0.3-android-r7/dk64recomp-android-v1.0.3-android-r7.apk",
      size: "10.0 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Donkey%20Kong%2064%20(USA).png",
      alt: "Donkey Kong 64 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/a/ae/DonkeyKong64CoverArt.jpg",
    alt: "Donkey Kong 64 (box art)",
    credit: "Wikipedia",
  },
  summary: "Donkey Kong 64 is a 1999 platform game developed by Rare and published by Nintendo for the Nintendo 64. It is the first Donkey Kong game to feature 3D gameplay. As the gorilla Donkey Kong, the player explores themed levels to collect items and rescue his family members from the crocodile King K. Rool. The player completes minigames and puzzles as five playable Kong characters—each with their own special abilities—to receive bananas and other collectibles. In multiplayer modes, up to four players can compete in deathmatch and last man standing games.",
  summaryEs: "Donkey Kong 64 es un videojuego de plataformas de 1999 desarrollado por Rare y publicado por Nintendo para Nintendo 64. Es el primer juego en 3D de la serie Donkey Kong. Como el gorila Donkey Kong, se explora niveles temáticos para recolectar artículos y rescatar a sus amigos secuestrados por el rey K. Rool. El jugador completa minijuegos y rompecabezas como cinco personajes Kong jugables, cada uno con sus propias habilidades especiales, para recibir plátanos y otros objetos coleccionables.",
  notes: "Android port (NDK) of Donkey Kong 64: Recompiled, with RT64/Vulkan, N64ModernRuntime and SDL2. Bring your own NTSC-U 1.0 ROM. Latest release: v1.0.3-android-r7.",
  notesEs: "Port para Android (NDK) de Donkey Kong 64: Recompiled, con RT64/Vulkan, N64ModernRuntime y SDL2. Aporta tu propia ROM NTSC-U 1.0. Última release: v1.0.3-android-r7.",
};
