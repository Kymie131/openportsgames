import type { Port } from "@/lib/ports/schema";

export const castlevaniaSotnDecomp: Port = {
  schema: "port",
  id: "castlevania-sotn-decomp",
  title: "Castlevania: SotN Decompilation",
  game: "Castlevania: Symphony of the Night",
  developers: ["Xeeynamo"],
  publisher: "Konami",
  originalYear: 1997,
  portType: "decompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows","linux","macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/Xeeynamo/sotn-decomp"],
  license: { spdx: "AGPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  related: ["symphony-recomp"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Xeeynamo/sotn-decomp/releases/download/cc1-psx-26/allegrex-as.tar.gz",
      size: "4.2 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/Xeeynamo/sotn-decomp/releases/download/cc1-psx-26/allegrex.tar.gz",
      size: "4.2 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/Xeeynamo/sotn-decomp/releases/download/cc1-psx-26/cygnus-2.7-96Q3-bin.tar.gz",
      size: "3.2 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/Xeeynamo/sotn-decomp/releases/download/cc1-psx-26/clang-format.tar.gz",
      size: "1.9 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/Xeeynamo/sotn-decomp/releases/download/cc1-psx-26/mwccpsp_219.tar.gz",
      size: "1.3 MB",
    },
    {
      label: "Windows",
      url: "https://github.com/Xeeynamo/sotn-decomp/releases/download/cc1-psx-26/cc1-psx-26.tar.gz",
      size: "1.0 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Castlevania%20-%20Symphony%20of%20the%20Night%20(USA).png",
      alt: "Castlevania: Symphony of the Night gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/c/cf/Castlevania_SOTN_PAL.jpg",
    alt: "Castlevania: Symphony of the Night (box art)",
    credit: "Wikipedia",
  },
  summary: "Castlevania: Symphony of the Night is a 1997 action role-playing game developed and published by Konami for the PlayStation and Sega Saturn. It is a direct sequel to Castlevania: Rondo of Blood, set five years after its events. It was directed and produced by Toru Hagihara, with Koji Igarashi acting as assistant director.",
  summaryEs: "Castlevania: Symphony of the Night, conocido en Japón como Akumajō Dracula X: Gekka no Yasōkyoku , es un videojuego de acción-aventura de gráficos 2D desarrollado y publicado por Konami en el año 1997. Es el XIII episodio de las series de Castlevania, siendo este el primero lanzado para las consolas PlayStation y Saturn. Por otro lado, hablamos de una secuela directa de su antecesor solo lanzado en Japón: Akumajou Dracula X: Chi no Rondo para la plataforma de NEC PC-Engine CD.",
  notes: "Work-in-progress matching decompilation of Castlevania: Symphony of the Night (PlayStation 1, PSP and Sega Saturn). Separate project from the recompilation already in the catalog.",
  notesEs: "Decompilación matching en curso de Castlevania: Symphony of the Night (PlayStation 1, PSP y Sega Saturn). Proyecto distinto de la recompilación que ya está en el catálogo.",
};
