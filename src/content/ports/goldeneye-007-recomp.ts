import type { Port } from "@/lib/ports/schema";

export const goldeneye007Recomp: Port = {
  schema: "port",
  id: "goldeneye-007-recomp",
  title: "GoldenEye Recomp",
  game: "GoldenEye 007",
  developers: ["SunJaycy"],
  publisher: "Nintendo",
  originalYear: 1997,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.2.4", date: "2026-06-18" },
  sources: ["https://github.com/SunJaycy/GoldenEye-Recomp"],
  license: { spdx: "Unlicense" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  related: ["goldeneye-64-recompiled","goldeneye-007-xbla-recomp"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/SunJaycy/GoldenEye-Recomp/releases/download/Goldeneye1.2.4/GoldenEye-Recomp-Win.rar",
      size: "9.1 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/GoldenEye%20007%20(USA).png",
      alt: "GoldenEye 007 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/1/13/GoldenEye_007_N64_cover.jpg",
    alt: "GoldenEye 007 (box art)",
    credit: "Wikipedia",
  },
  summary: "GoldenEye 007 is a 2010 first-person shooter video game developed by Eurocom and published by Activision for the Wii, with a handheld version for Nintendo DS developed by n-Space. It is a modern reimagining of the 1995 James Bond film GoldenEye as well as a remake of the 1997 Nintendo 64 game of the same name. The game was officially announced by Nintendo at their E3 2010 conference presentation. It was released in November 2010 in tandem with another James Bond game, Blood Stone. It was the fifth James Bond game developed by Eurocom and their second under Activision.",
  summaryEs: "GoldenEye 007 es un videojuego de disparos en primera persona desarrollado por Eurocom y distribuido por Activision y MGM Interactive. Es el remake del videojuego del mismo nombre desarrollado por Rare y publicado por Nintendo en 1997 para la consola Nintendo 64 y una reinterpretación de la película de James Bond de 1995, GoldenEye.",
  notes: "GoldenEye 007 (Nintendo 64, 1997) as a native Windows program, with mouselook, widescreen and modern controllers. Latest release: Goldeneye1.2.4.",
  notesEs: "GoldenEye 007 (Nintendo 64, 1997) como programa nativo de Windows, con mouselook, panorámico y mandos modernos. Última release: Goldeneye1.2.4.",
};
