import type { Port } from "@/lib/ports/schema";

export const mango77xMhforever: Port = {
  schema: "port",
  id: "mango77x-mhforever",
  title: "Monster Hunter Freedom Unite (MHForever)",
  game: "Monster Hunter Freedom Unite",
  developers: ["Mango77x"],
  publisher: "Capcom",
  originalYear: 2008,
  portType: "recompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.12.0", date: "2026-11-18" },
  sources: ["https://github.com/Mango77x/MHForever"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation Portable"],
  summary: "Monster Hunter Freedom Unite is an action role-playing game developed and published by Capcom for the PlayStation Portable and iOS. It is an expanded version of the original Monster Hunter Freedom 2 and was released on March 27, 2008, in Japan as Monster Hunter Portable 2nd G .",
  summaryEs: "Monster Hunter Freedom Unite, conocido en Japón como Monster Hunter Portable 2nd G, es un videojuego de la serie Monster Hunter, para PlayStation Portable. Se trata de una expansión de Monster Hunter Freedom 2 y fue lanzado al mercado el 27 de marzo de 2008 en Japón, como Monster Hunter 2G. En el Tokyo Game Show de 2008 se anunció que sería lanzado para el resto del mundo como Monster Hunter Freedom Unite en primavera de 2009.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Mango77x/MHForever/releases/download/v0.9.5/MHForever-0.9.5-windows-x64.zip",
      size: "118.9 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_Portable/master/Named_Snaps/Monster%20Hunter%20Freedom%20Unite%20(USA)%20(En%2CFr%2CDe%2CEs%2CIt).png",
      alt: "Monster Hunter Freedom Unite gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/0/01/MonsterHunterFreedomUnite.jpg",
    alt: "Monster Hunter Freedom Unite (box art)",
    credit: "Wikipedia",
  },
  notes: "Monster Hunter Freedom Unite: static recompilation by Mango77x for Windows. Bring your own copy of the game.",
  notesEs: "Monster Hunter Freedom Unite: recompilación estática de Mango77x para Windows. Aporta tu propia copia del juego.",
};
