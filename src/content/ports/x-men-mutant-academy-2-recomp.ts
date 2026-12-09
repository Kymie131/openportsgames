import type { Port } from "@/lib/ports/schema";

export const xMenMutantAcademy2Recomp: Port = {
  schema: "port",
  id: "x-men-mutant-academy-2-recomp",
  title: "X-Men: Mutant Academy 2 Recompiled",
  game: "X-Men: Mutant Academy 2",
  developers: ["PortsDR"],
  publisher: "Activision",
  originalYear: 2001,
  portType: "recompilation",
  genre: "fighting",
  openSource: false,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.1", date: "2026-09-08" },
  sources: ["https://github.com/GTTeancum/xmen-mutant-academy-2-pc"],
  license: { spdx: "NOASSERTION", note: "no public repository or license" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  summary: "X-Men: Mutant Academy 2 is a 2.5D fighting game for the PlayStation video game console. It was developed by Paradox Development and published by Activision on September 18, 2001. It is the sequel to X-Men: Mutant Academy and predecessor to X-Men: Next Dimension.",
  summaryEs: "X-Men: Mutant Academy 2 es un videojuego de lucha en 2.5D desarrollado por Paradox Development y publicado por Activision para PlayStation. Fue el 18 de septiembre de 2001. Es la secuela de X-Men: Mutant Academy y predecesora de X-Men: Next Dimension.",
  notes:
    "Listed on the PortsDR community index with no public repository. You need your own game data.",
  notesEs:
    "Listado en el índice comunitario PortsDR, sin repositorio público. Necesitas tus propios datos del juego.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/GTTeancum/xmen-mutant-academy-2-pc/releases/download/v1.1/XMenMA2-portable.zip",
      size: "186.4 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/X-Men%20-%20Mutant%20Academy%202%20(Europe).png",
    alt: "X-Men: Mutant Academy 2 (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/X-Men%20-%20Mutant%20Academy%202%20(Europe).png",
      alt: "X-Men: Mutant Academy 2 (screenshot)",
      credit: "Libretro",
    },
  ],
};
