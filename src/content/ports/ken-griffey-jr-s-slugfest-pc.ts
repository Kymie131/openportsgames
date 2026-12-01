import type { Port } from "@/lib/ports/schema";

export const kenGriffeyJrSSlugfestPc: Port = {
  schema: "port",
  id: "ken-griffey-jr-s-slugfest-pc",
  title: "Ken Griffey Jr.'s Slugfest (PC)",
  game: "Ken Griffey Jr.'s Slugfest",
  developers: ["CalenCyr"],
  publisher: "Nintendo",
  originalYear: 1999,
  portType: "recompilation",
  genre: "sports",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/CalenCyr/SlugfestRecompiled"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Ken%20Griffey%20Jr.'s%20Slugfest%20(USA).png",
      alt: "Ken Griffey Jr.'s Slugfest gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/7/71/Ken_Griffey_Jr.%27s_Slugfest_cover.png",
    alt: "Ken Griffey Jr.'s Slugfest (box art)",
    credit: "Wikipedia",
  },
  summary: "Ken Griffey Jr.'s Slugfest is a 1999 baseball video game developed by Angel Studios and published by Nintendo for the Nintendo 64. It was released in May 1999 only in North America. A Game Boy Color port developed by Software Creations was released in June 1999. Featuring real-life player Ken Griffey Jr., it is a sequel to Major League Baseball Featuring Ken Griffey Jr., released for the Nintendo 64, which itself was preceded by Software Creation's Ken Griffey Jr. Presents Major League Baseball and Rare's Ken Griffey Jr.'s Winning Run, both released for the Super NES.",
  summaryEs: "Ken Griffey Jr.'s Slugfest es un videojuego de béisbol desarrollado por Angel Studios y publicado por Nintendo para las consolas Nintendo 64 y Game Boy Color. El juego únicamente salió en Estados Unidos, llegando al mercado norteamericano el 11 de mayo de 1999.",
  notes: "Ken Griffey Jr.'s Slugfest (Nintendo, 1999) running on Windows through static recompilation. You need your own copy of the game.",
  notesEs: "Ken Griffey Jr.'s Slugfest (Nintendo, 1999) en Windows mediante recompilación estática. Necesitas tu propia copia del juego.",
};
