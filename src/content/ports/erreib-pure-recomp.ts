import type { Port } from "@/lib/ports/schema";

export const erreibPureRecomp: Port = {
  schema: "port",
  id: "erreib-pure-recomp",
  title: "Wipeout Pure",
  game: "Wipeout Pure",
  developers: ["erreib"],
  publisher: "Sony Interactive Entertainment",
  originalYear: 2005,
  portType: "recompilation",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "macos"],
  status: "beta",
  release: { version: "0.2.0", date: "2026-10-20" },
  sources: ["https://github.com/erreib/pure-recomp"],
  license: { spdx: "GPL-2.0" },
  verified: false,
  sourceVerified: true,
  addedAt: "2026-10-23",
  originalSystems: ["PlayStation Portable"],
  summary: "Wipeout Pure is a 2005 racing video game developed by Studio Liverpool and published by Sony Computer Entertainment for the PlayStation Portable. It was released as a launch title for the platform in North America and PAL territories, in March and September respectively. The sixth installment of the Wipeout series, following Wipeout Fusion (2002), the game takes place in the year 2197, exactly 100 years after the events of Wipeout 2097 (1996), and revolves around players competing in the FX300 anti-gravity racing league.",
  summaryEs: "Wipeout Pure es un videojuego de carreras futurista desarrollado por Sony Studio Liverpool y publicado por Sony Computer Entertainment para PlayStation Portable. Se lanzó por primera vez el 24 de marzo de 2005 en América del Norte, el 7 de abril de 2005 en Japón y el 1 de septiembre de 2005 en Europa. En Norteamérica y Europa, fue un título de lanzamiento para la plataforma.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/erreib/pure-recomp/releases/download/v0.2.0/pure-recomp-0.2.0-windows-x64.zip",
      size: "41.3 MB",
    },
    {
      label: "macOS",
      url: "https://github.com/erreib/pure-recomp/releases/download/v0.2.0/pure-recomp-0.2.0-macos-arm64.zip",
      size: "28.1 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_Portable/master/Named_Snaps/WipEout%20Pure%20(USA)%20(En%2CFr%2CEs)%20(v1.04).png",
      alt: "Wipeout Pure gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/8/8e/Wipeoutpure.jpg",
    alt: "Wipeout Pure (box art)",
    credit: "Wikipedia",
  },
  notes: "Wipeout Pure: static recompilation by erreib for Windows, macOS. Bring your own copy of the game.",
  notesEs: "Wipeout Pure: recompilación estática de erreib para Windows, macOS. Aporta tu propia copia del juego.",
};
