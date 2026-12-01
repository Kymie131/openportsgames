import type { Port } from "@/lib/ports/schema";

export const darkCloud2Recomp: Port = {
  schema: "port",
  id: "dark-cloud-2-recomp",
  title: "Dark Cloud 2 Recompiled",
  game: "Dark Cloud 2",
  developers: ["PortsDR"],
  publisher: "Sony Computer Entertainment",
  originalYear: 2002,
  portType: "recompilation",
  genre: "rpg",
  openSource: false,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.9.5", date: "2026-10-10" },
  sources: ["https://github.com/Red-tv141/DC2-PS2RECOMP"],
  license: { spdx: "NOASSERTION", note: "no public repository or license" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation 2"],
  summary: "Dark Cloud is an 2000 action role-playing game developed by Level-5 and published by Sony Computer Entertainment for the PlayStation 2. Originally intended as a launch title for the system, the game was eventually released in Japan in December 2000, in North America in May 2001, and in Europe in September 2001. A second installment, Dark Chronicle, was released in Japan in 2002 and worldwide the following year.",
  summaryEs: "Dark Cloud es un videojuego de rol (RPG) para la consola PlayStation 2 (PS2). Fue desarrollado por Level-5 y distruibuido por Sony Computer Entertainment en el año 2000 para Japón y 2001 para América y Europa. Dark Cloud combina elementos de los videojuegos de rol de acción y de los videojuegos de construcción de ciudades. Una secuela, llamada Dark Chronicle, fue publicada dos años después.",
  notes: "Indexed by PortsDR. No official repository is available, and it needs your own copy.",
  notesEs: "Indexado en PortsDR. No hay repositorio oficial disponible y necesita tu propia copia.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Red-tv141/DC2-PS2RECOMP/releases/download/0.9.5/DC2Recomp0.9.5.rar",
      size: "122.1 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Snaps/Dark%20Cloud%202%20(USA)%20(v1.00).png",
      alt: "Dark Cloud 2 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://thumbnails.libretro.com/Sony%20-%20PlayStation%202/Named_Boxarts/Dark%20Cloud%202%20(USA)%20(v2.00).png",
    alt: "Dark Cloud 2 (cover)",
    credit: "Box art",
  },
};
