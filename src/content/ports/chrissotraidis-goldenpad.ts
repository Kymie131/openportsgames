import type { Port } from "@/lib/ports/schema";

export const chrissotraidisGoldenpad: Port = {
  schema: "port",
  id: "chrissotraidis-goldenpad",
  title: "GoldenEye 007",
  game: "GoldenEye 007",
  developers: ["chrissotraidis"],
  publisher: "Nintendo",
  originalYear: 1997,
  portType: "source-port",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "macos"],
  status: "beta",
  release: { version: "0.2.2", date: "2026-09-30" },
  sources: ["https://github.com/chrissotraidis/goldenpad"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["Nintendo 64"],
  summary: "GoldenEye 007 is a 2010 first-person shooter video game developed by Eurocom and published by Activision for the Wii, with a handheld version for Nintendo DS developed by n-Space. It is a modern reimagining of the 1995 James Bond film GoldenEye as well as a remake of the 1997 Nintendo 64 game of the same name. The game was officially announced by Nintendo at their E3 2010 conference presentation. It was released in November 2010 in tandem with another James Bond game, Blood Stone. It was the fifth James Bond game developed by Eurocom and their second under Activision.",
  summaryEs: "GoldenEye 007 es un videojuego de disparos en primera persona desarrollado por Eurocom y distribuido por Activision y MGM Interactive. Es el remake del videojuego del mismo nombre desarrollado por Rare y publicado por Nintendo en 1997 para la consola Nintendo 64 y una reinterpretación de la película de James Bond de 1995, GoldenEye.",
  notes: "GoldenEye 007: source port by chrissotraidis for Windows, macOS. Bring your own copy of the game.",
  notesEs: "GoldenEye 007: source port de chrissotraidis para Windows, macOS. Aporta tu propia copia del juego.",
  downloads: [
    {
      label: "iOS",
      url: "https://github.com/chrissotraidis/goldenpad/releases/download/v0.3.0/GoldenPad-v0.3.0-ios-shell.ipa",
      size: "5.7 MB",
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
};
