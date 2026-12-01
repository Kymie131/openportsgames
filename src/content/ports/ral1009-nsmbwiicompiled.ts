import type { Port } from "@/lib/ports/schema";

export const ral1009Nsmbwiicompiled: Port = {
  schema: "port",
  id: "ral1009-nsmbwiicompiled",
  title: "New Super Mario Bros. Wii",
  game: "New Super Mario Bros. Wii",
  developers: ["ral1009"],
  publisher: "Nintendo",
  originalYear: 2009,
  portType: "recompilation",
  genre: "platformer",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.1.0", date: "2026-10-12" },
  sources: ["https://github.com/ral1009/NSMBWiicompiled"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Wii"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/ral1009/NSMBWiicompiled/releases/download/v0.2.2/NSMBWCompiled-v0.2.2-32e8f44.zip",
      size: "80.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii/master/Named_Snaps/New%20Super%20Mario%20Bros.%20Wii%20(USA).png",
      alt: "New Super Mario Bros. Wii gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/8/8f/NewSuperMarioBrosWiiBoxart.png",
    alt: "New Super Mario Bros. Wii (box art)",
    credit: "Wikipedia",
  },
  summary: "New Super Mario Bros. Wii is a 2009 platform game developed and published by Nintendo for the Wii. A follow-up to New Super Mario Bros., it was first released in Australia, North America, and Europe in November 2009, followed by Japan a month later. It was released on the Wii U's Virtual Console in 2016, though only in Europe, Australia and Japan. A port in high definition resolution for the Nvidia Shield TV was released only in China in December 2017.",
  summaryEs: "New Super Mario Bros. Wii es un videojuego de plataformas desarrollado y publicado por Nintendo para la Wii. Se trata de la secuela de New Super Mario Bros. y salió a la venta en Australia, Norteamérica y Europa en noviembre de 2009, seguido de Japón un mes después. En 2016 debutó para la Consola Virtual de Wii U, aunque solo en Europa, Australia y Japón. En diciembre de 2017 lanzaron una versión en alta definición para la Nvidia Shield TV solo en China.",
  notes: "New Super Mario Bros. Wii: static recompilation by ral1009 for Windows. Bring your own copy of the game.",
  notesEs: "New Super Mario Bros. Wii: recompilación estática de ral1009 para Windows. Aporta tu propia copia del juego.",
};
