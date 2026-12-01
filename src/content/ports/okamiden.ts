import type { Port } from "@/lib/ports/schema";

export const Okamiden: Port = {
  schema: "port",
  id: "okamiden",
  title: "Ōkamiden",
  game: "Ōkamiden",
  developers: ["dothacktranslate"],
  publisher: "Capcom",
  originalYear: 2010,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/dothacktranslate/okamiden-decomp"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo DS"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_DS/master/Named_Snaps/Okamiden%20(USA).png",
      alt: "Ōkamiden gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/8/83/Okamiden-title.jpg",
    alt: "Ōkamiden (box art)",
    credit: "Wikipedia",
  },
  summary: "Ōkamiden, known in Japan as Ōkamiden: Chiisaki Taiyō, is a 2010 action-adventure game developed by Mobile & Game Studio, Inc. and published by Capcom for the Nintendo DS. It is a spiritual successor, rather than a sequel, to Ōkami, a game released originally for the PlayStation 2.",
  summaryEs: "Ōkamiden, conocido como Ōkamiden: Chiisaki Taiyō en Japón, es un videojuego de acción-aventura distribuido por Capcom para la consola portátil Nintendo DS. Es una secuela directa de Ōkami, un videojuego lanzado para la PlayStation 2, Wii, y PlayStation 3.",
  notes: "Decompilation of Okamiden (U) for the Nintendo DS.",
  notesEs: "Decompilación de Okamiden (U) para Nintendo DS.",
};
