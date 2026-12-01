import type { Port } from "@/lib/ports/schema";

export const BlastCorps: Port = {
  schema: "port",
  id: "blast-corps",
  title: "Blast Corps",
  game: "Blast Corps",
  developers: ["SlaveOfIDO"],
  publisher: "Nintendo",
  originalYear: 1997,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/SlaveOfIDO/blastcorps"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 64"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Snaps/Blast%20Corps%20(USA).png",
      alt: "Blast Corps gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/8/83/Blast_Corps_Coverart.png",
    alt: "Blast Corps (cover)",
    credit: "Wikipedia",
  },
  summary: "Blast Corps is a 1997 action game developed by Rare and published by Nintendo for the Nintendo 64. The player uses vehicles to destroy buildings in the path of a runaway nuclear missile carrier. In the game's 57 levels, the player solves puzzles by transferring between vehicles to move objects and bridge gaps. It was released in March 1997 in Japan and North America. A wider release followed at the end of that year.",
  summaryEs: "Blast Corps es un videojuego de 1997 para la Nintendo 64, siendo la mecánica principal del juego utilizar vehículos para destruir y limpiar el camino de un vehículo con misiles nucleares. El juego contiene un total de 57 niveles en el cual utilizaremos diversas mecánicas para la resolución de diversos puzles como mover objetos con los distintos vehículos para rellenar huecos para que hagan de puente. Fue desarrollado por Rare, publicado por Nintendo y lanzado en marzo de 1997 en Japón y Norteamérica.",
  notes: "Decompilation of Blast Corps (Other).",
  notesEs: "Decompilación de Blast Corps (Other).",
};
