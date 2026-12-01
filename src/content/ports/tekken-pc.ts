import type { Port } from "@/lib/ports/schema";

export const tekkenPc: Port = {
  schema: "port",
  id: "tekken-pc",
  title: "Tekken (PC)",
  game: "Tekken",
  developers: ["fabioap-cpu"],
  publisher: "Namco",
  originalYear: 1994,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: null, date: null },
  sources: ["https://github.com/fabioap-cpu/Tekken1Recomp"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  summary: "Tekken (鉄拳) is a 1994 fighting game developed and published by Namco. It was originally released on arcades, then ported to the PlayStation home console in 1995. One of the earliest 3D polygon-based games of the genre, Tekken was Namco's answer to Virtua Fighter and was designed by Seiichi Ishii, who himself was also the game's designer when he worked at Sega previously. The game was developed on the purpose-built low-cost System 11 board, based on PlayStation hardware.",
  summaryEs: "Tekken es un videojuego de lucha del año 1994 desarrollado y distribuido por Namco para correr en máquinas recreativas. Luego, en 1995, se publicó una versión para la PlayStation original de Sony. Tekken fue uno de los primeros videojuegos de lucha en estar hechos enteramente en gráficos tridimensionales poligonales, y fue creado por Namco para competir contra el entonces célebre Virtua Fighter de su otrora rival, Sega. Fue diseñado por Seiichi Ishii, el mismo programador que diseñó a Virtua Fighter cuando trabajaba en Sega dos años antes.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Tekken%20(USA).png",
      alt: "Tekken gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Tekken%20(USA).png",
    alt: "Tekken (box art)",
    credit: "libretro",
  },
  notes: "Tekken (Namco, 1994) running on Windows through static recompilation. Latest release: v2.1. You need your own copy of the game.",
  notesEs: "Tekken (Namco, 1994) en Windows mediante recompilación estática. Última release: v2.1. Necesitas tu propia copia del juego.",
};
