import type { Port } from "@/lib/ports/schema";

export const pointBlankRecompiled: Port = {
  schema: "port",
  id: "point-blank-recompiled",
  title: "Point Blank (PC)",
  game: "Point Blank",
  developers: ["TekRantGaming"],
  publisher: "Namco",
  originalYear: 1994,
  portType: "recompilation",
  genre: "shooter",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.1.0", date: "2026-10-04" },
  sources: ["https://github.com/TekRantGaming/point-blank-recompiled"],
  license: { spdx: "NOASSERTION", note: "no SPDX license in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["PlayStation"],
  summary: "Point Blank is a first-person shooter video game developed by the South Korean company Zepetto for Microsoft Windows.",
  summaryEs: "Point Blank es un videojuego de disparos publicado por NC en 2010.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/TekRantGaming/point-blank-recompiled/releases/download/v1.1.0/PointBlank-PC-Port-v1.1.0-windows-x64.zip",
      size: "37.8 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/TekRantGaming/point-blank-recompiled/HEAD/docs/images/gameplay-2.jpg",
      alt: "Point Blank port screenshot",
      credit: "TekRantGaming/point-blank-recompiled",
    },
    {
      src: "https://raw.githubusercontent.com/TekRantGaming/point-blank-recompiled/HEAD/docs/images/gameplay-3.jpg",
      alt: "Point Blank port screenshot",
      credit: "TekRantGaming/point-blank-recompiled",
    },
  ],
  cover: {
    src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Point%20Blank%20(USA).png",
    alt: "Point Blank (box art)",
    credit: "libretro",
  },
  notes: "Native PC port of Namco's Point Blank (PlayStation, 1994) by static recompilation with PSXRecomp: aim with the mouse or a controller, no light gun needed. Bring your own disc. Latest release: v1.1.0.",
  notesEs: "Port nativo a PC de Point Blank de Namco (PlayStation, 1994) mediante recompilación estática con PSXRecomp: apunta con el ratón o un mando, sin pistola de luz. Aporta tu propio disco. Última release: v1.1.0.",
};
