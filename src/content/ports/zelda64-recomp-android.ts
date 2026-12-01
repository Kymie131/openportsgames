import type { Port } from "@/lib/ports/schema";

export const zelda64RecompAndroid: Port = {
  schema: "port",
  id: "zelda64-recomp-android",
  title: "Zelda64 Recompiled (Android)",
  game: "The Legend of Zelda: Majora's Mask",
  developers: ["linkzenic"],
  publisher: "Nintendo",
  originalYear: 2000,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "beta",
  release: { version: "0.6.10", date: "2026-07-29" },
  sources: ["https://github.com/linkzenic/Zelda64Recomp-Android"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  related: ["zelda64-recomp","maskpad"],
  downloads: [
    {
      label: "Android",
      url: "https://github.com/linkzenic/Zelda64Recomp-Android/releases/download/0.6.10/Zelda64-Recompiled-Android-App-0.6.10.apk",
      size: "35.0 MB",
    },
    {
      label: "Android arm64",
      url: "https://github.com/linkzenic/Zelda64Recomp-Android/releases/download/0.6.10/MMRecompRando-Android-Mod-arm64-v0.9.5-android.2.zip",
      size: "1.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Legend%20of%20Zelda%2C%20The%20-%20Majora's%20Mask%20(USA).png",
      alt: "The Legend of Zelda: Majora's Mask gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/6/60/The_Legend_of_Zelda_-_Majora%27s_Mask_Box_Art.jpg",
    alt: "The Legend of Zelda: Majora's Mask (box art)",
    credit: "Wikipedia",
  },
  summary: "The Legend of Zelda: Majora's Mask is a 2000 action-adventure game developed and published by Nintendo for the Nintendo 64. It is the second game in The Legend of Zelda series to use 3D graphics, following Ocarina of Time (1998). Designed by a creative team led by Eiji Aonuma, Yoshiaki Koizumi, and Shigeru Miyamoto, Majora's Mask was completed in less than two years. It features enhanced graphics and several gameplay changes, but reuses elements and character models from Ocarina of Time, a creative decision made necessary by time constraints.",
  summaryEs: "The Legend of Zelda: Majora's Mask es un videojuego de acción-aventura del año 2000 desarrollado y publicado por Nintendo para la Nintendo 64. Fue el segundo juego de The Legend of Zelda que utilizó gráficos 3D, después de Ocarina of Time (1998). Diseñado por un equipo creativo liderado por Eiji Aonuma, Yoshiaki Koizumi y Shigeru Miyamoto, Majora's Mask se completó en menos de dos años.",
  notes: "Android port of Zelda64 Recompiled, the Majora's Mask (Nintendo 64, 2000) recompilation. Bring your own ROM. Latest release: 0.6.10.",
  notesEs: "Port para Android de Zelda64 Recompiled, la recompilación de Majora's Mask (Nintendo 64, 2000). Aporta tu propia ROM. Última release: 0.6.10.",
};
