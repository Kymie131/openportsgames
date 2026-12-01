import type { Port } from "@/lib/ports/schema";

export const omegakatana92ArmoredCoreRecomp: Port = {
  schema: "port",
  id: "omegakatana92-armored-core-recomp",
  title: "Armored Core",
  game: "Armored Core",
  developers: ["omegakatana92"],
  publisher: "Sony Computer Entertainment",
  originalYear: 1997,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.0.0", date: "2026-09-13" },
  sources: ["https://github.com/omegakatana92/Armored-Core-Recomp"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/omegakatana92/Armored-Core-Recomp/releases/download/v1.0.0/Armored.Core.zip",
      size: "12.8 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Armored%20Core%20(USA).png",
      alt: "Armored Core gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation/Named_Boxarts/Armored%20Core%20(Europe)%20(En,Fr,De,Es,It).png",
    alt: "Armored Core (box art)",
    credit: "Box art",
  },
  summary: "Armored Core is a 1997 third-person shooter mecha video game developed by FromSoftware for the PlayStation. The first installment in the Armored Core series, it was released outside Japan by Sony Computer Entertainment. A digital port was released in 2007 in Japan and 2015 in North America on the PlayStation Network as a part of the PSone Classics line of games.",
  summaryEs: "Armored Core es un videojuego de mecha lanzado en 1997. Este es el primero en la serie Armored Core para la PlayStation Portable, PlayStation, PlayStation 2, Xbox 360 y plataformas de telefonía móvil. Este es un videojuego de acción de perspectiva en tercera persona.",
  notes: "Armored Core: static recompilation by omegakatana92 for Windows. Bring your own copy of the game.",
  notesEs: "Armored Core: recompilación estática de omegakatana92 para Windows. Aporta tu propia copia del juego.",
};
