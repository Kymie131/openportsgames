import type { Port } from "@/lib/ports/schema";

export const prBoomPlusRt: Port = {
  schema: "port",
  id: "prboom-plus-rt",
  title: "PrBoom-Plus RT",
  game: "Doom / Doom II",
  developers: ["id Software"],
  publisher: "id Software",
  originalYear: 1993,
  genre: "shooter",
  openSource: true,
  portType: "source-port",
  platforms: ["linux"],
  status: "beta",
  release: { version: "2.6.1-rt1.0.7", date: "2026-06-22" },
  sources: ["https://github.com/tomboylover93/prboom-plus-rt"],
  license: {
    spdx: "NOASSERTION",
    note: "PrBoom-Plus is GPL-2.0, the ray-traced renderer is MIT",
  },
  verified: true,
  verifiedAt: "2026-09-22",
  originalSystems: ["MS-DOS"],
  features: [
    "Real-time path-traced lighting for Doom",
    "Builds and runs on Linux with AMD RADV/Mesa fixes",
    "Ray-traced fallback for pre-RDNA GPUs",
    "FSR and CRT shader modes",
  ],
  featuresEs: [
    "Iluminación con trazado de rayos en tiempo real para Doom",
    "Se compila y funciona en Linux con arreglos para AMD RADV/Mesa",
    "Respaldo con trazado de rayos para GPU anteriores a RDNA",
    "Modos de shader FSR y CRT",
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/tomboylover93/prboom-plus-rt/master/screenshots/maxfps.png",
      alt: "Doom gameplay in PrBoom-Plus RT showing the high FPS counter",
      credit: "PrBoom-Plus RT",
    },
  ],
  summary: "Doom II, also known as Doom II: Hell on Earth, is a 1994 first-person shooter video game developed and published by id Software for MS-DOS. It was released on Mac OS the following year. Whereas the original Doom was initially only available through shareware and mail order, Doom II was the first Doom game released initially in stores.",
  summaryEs: "Doom II: Hell on Earth es un videojuego de disparos en primera persona desarrollado por ID Software. Fue lanzado para MS-DOS en 1994 y Macintosh 1995. A diferencia del Doom original, que inicialmente solo estaba disponible a través de shareware y pedidos por correo, Doom II se vendió en las tiendas.",
  notes:
    "Linux fork of PrBoom-Plus that adds the real-time ray-traced Doom renderer, with packaging fixes for current Mesa drivers. Requires the original game's WAD files, which the player must own.",
  notesEs:
    "Fork para Linux de PrBoom-Plus que añade el renderizador de Doom con trazado de rayos en tiempo real, con arreglos de empaquetado para drivers Mesa actuales. Requiere los archivos WAD del juego original, que el jugador debe poseer.",
  downloads: [
    {
      label: "Linux",
      url: "https://github.com/tomboylover93/prboom-plus-rt/releases/download/v2.6.1-rt1.0.7/prboom-rt-1.0.7.tar.gz",
      size: "34.7 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/DOS/master/Named_Boxarts/Doom.png",
    alt: "Doom / Doom II (cover)",
    credit: "Box art",
  },
};
