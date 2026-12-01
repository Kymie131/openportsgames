import type { Port } from "@/lib/ports/schema";

export const doa3Re: Port = {
  schema: "port",
  id: "doa3-re",
  title: "Dead or Alive 3 (PC)",
  game: "Dead or Alive 3",
  developers: ["NoRain211"],
  publisher: "Tecmo",
  originalYear: 2001,
  portType: "recompilation",
  genre: "fighting",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "alpha",
  release: { version: "0.6.2", date: "2026-11-04" },
  sources: ["https://github.com/NoRain211/doa3-re"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Xbox"],
  related: ["doaxbv-re"],
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/NoRain211/doa3-re/releases/download/v0.6.2/DOA3-0.6.2.zip",
      size: "10.5 MB",
    },
    {
      label: "Linux",
      url: "https://github.com/NoRain211/doa3-re/releases/download/v0.6.2/DOA3-0.6.2-Linux.tar.gz",
      size: "9.9 MB",
    },
    {
      label: "macOS",
      url: "https://github.com/NoRain211/doa3-re/releases/download/v0.6.2/DOA3-0.6.2-macOS.tar.gz",
      size: "9.9 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Dead%20or%20Alive%203%20(USA).png",
      alt: "Dead or Alive 3 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/2/26/Dead_or_Alive_3_cover_art.png",
    alt: "Dead or Alive 3 (box art)",
    credit: "Wikipedia",
  },
  summary: "Dead or Alive 3 is a 2001 fighting game developed by Team Ninja and published by Tecmo for the Xbox console as one of its launch titles. It is the third main entry in the Dead or Alive fighting series following Dead or Alive 2 (1999). Dead or Alive 3 improved upon the gameplay and graphics in beautiful detail compared to that of its predecessors. The game's story focuses on DOATEC's attempt to create the ultimate human weapon through their Omega Project by capturing the Mugen Tenshin Ninja Clan's Hajin Mon leader, Genra, and transforming him into an evil superhuman called Omega.",
  summaryEs: "Dead or Alive 3 es un videojuego de lucha de 2001 desarrollado por Team Ninja y publicado por Tecmo exclusivamente para la consola Xbox como uno de sus títulos de lanzamiento. Es la tercera entrada principal en la serie de lucha Dead or Alive. Dead or Alive 3 mejoró la jugabilidad y los gráficos con un detalle superior en comparación con sus predecesores.",
  notes: "Native Windows port of Dead or Alive 3 (Xbox, 2001) built by static recompilation with a hand-written runtime, with the goal of rewriting it into readable source. Requires your own copy of the game. Latest release: v0.2.",
  notesEs: "Port nativo para Windows de Dead or Alive 3 (Xbox, 2001) mediante recompilación estática con runtime propio, con el objetivo de reescribirlo a código legible. Requiere tu propia copia del juego. Última release: v0.2.",
};
