import type { Port } from "@/lib/ports/schema";

export const streetFighterExPlusAlphaRecomp: Port = {
  schema: "port",
  id: "street-fighter-ex-plus-alpha-recomp",
  title: "Street Fighter EX Plus Alpha Recompiled",
  game: "Street Fighter EX Plus Alpha",
  developers: ["PortsDR"],
  publisher: "Capcom",
  originalYear: 1997,
  portType: "recompilation",
  genre: "fighting",
  openSource: false,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "0.2.4-alpha", date: "2026-10-21" },
  sources: ["https://github.com/guimaraf/plusalpha-recomp"],
  license: { spdx: "NOASSERTION", note: "no public repository or license" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  summary: "Street Fighter EX Plus Alpha is a fighting game.",
  summaryEs: "Street Fighter EX Plus Alpha es un videojuego de lucha.",
  notes:
    "A PortsDR community listing; no repository or release is public. The original game is required.",
  notesEs:
    "Ficha comunitaria de PortsDR; no hay repositorio ni release públicos. Hace falta el juego original.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/guimaraf/plusalpha-recomp/releases/download/v0.2.4-alpha/exPlusAlpha-20261021-193923.zip",
      size: "27.9 MB",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Street%20Fighter%20EX%20Plus%20Alpha%20(Europe).png",
    alt: "Street Fighter EX Plus Alpha (box art)",
    credit: "Box art",
  },
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Snaps/Street%20Fighter%20EX%20Plus%20Alpha%20(Europe).png",
      alt: "Street Fighter EX Plus Alpha (screenshot)",
      credit: "Libretro",
    },
  ],
};
