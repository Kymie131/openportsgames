import type { Port } from "@/lib/ports/schema";

export const JumpingFlash: Port = {
  schema: "port",
  id: "jumping-flash",
  title: "Jumping Flash",
  game: "Jumping Flash",
  developers: ["NotExactlySiev"],
  publisher: "Sony Interactive Entertainment",
  originalYear: 1995,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/NotExactlySiev/aloha"],
  license: { spdx: "NOASSERTION" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Jumping%20Flash!%20(USA).png",
      alt: "Jumping Flash gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/2/2e/Jumping_Flash_art.png",
    alt: "Jumping Flash (cover)",
    credit: "Wikipedia",
  },
  summary: "Jumping Flash! is a 1995 platform video game developed by Exact and Ultra and published by Sony Computer Entertainment for the PlayStation. It was originally released on 28 April 1995 in Japan, 29 September 1995 in Europe as well as 2 November 1995 in North America.",
  summaryEs: "Jumping Flash! es un videojuego de plataformas en primera persona desarrollado conjuntamente por Exact y Ultra y publicado por Sony Computer Entertainment. La primera entrega de la serie, Jumping Flash!, se lanzó por primera vez para PlayStation el 28 de abril de 1995 en Japón, el 29 de septiembre de 1995 en Europa y el 1 de noviembre de 1995 en América del Norte. Fue relanzado a través de la tienda PlayStation Network en PlayStation 3 y PlayStation Portable en 2007.",
  notes: "A decompilation and reverse engineering of Jumping Flash for PSX.",
  notesEs: "Decompilación e ingeniería inversa de Jumping Flash para PSX.",
};
