import type { Port } from "@/lib/ports/schema";

export const lotrTwoTowersRecomp: Port = {
  schema: "port",
  id: "lotr-two-towers-recomp",
  title: "The Lord of the Rings: The Two Towers (Xbox port)",
  game: "The Lord of the Rings: The Two Towers",
  developers: ["Shagg88"],
  publisher: "Electronic Arts",
  originalYear: 2002,
  portType: "recompilation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows"],
  status: "beta",
  release: { version: "1.1.3", date: "2026-10-20" },
  sources: ["https://github.com/Shagg88/Athelas"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Xbox"],
  related: ["lotr-return-of-the-king-recomp"],
  summary: "The Lord of the Rings: The Two Towers is a 2002 epic fantasy film directed by Peter Jackson from a screenplay by Fran Walsh, Philippa Boyens, Stephen Sinclair, and Jackson, based on 1954's The Two Towers, the second volume of the novel The Lord of the Rings by J. R. R. Tolkien. The sequel to 2001's The Lord of the Rings: The Fellowship of the Ring, the film is the second instalment in the Lord of the Rings trilogy.",
  summaryEs: "El término null, nulo o nil es a menudo utilizado en la computación para hacer referencia a la nada. Su significado y uso varía según el lenguaje de programación.",
  downloads: [
    {
      label: "Windows",
      url: "https://github.com/Shagg88/Athelas/releases/download/1.8.2/Athelas-1.8.2.zip",
      size: "153.2 MB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Lord%20of%20the%20Rings%2C%20The%20-%20The%20Two%20Towers%20(USA).png",
      alt: "The Lord of the Rings: The Two Towers gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/the-lord-of-the-rings-the-two-towers.svg",
    alt: "The Lord of the Rings: The Two Towers (generated cover)",
    credit: "OpenPortsGames",
  },
  notes:
    "The Xbox version of The Two Towers (EA, 2002) rebuilt as a native Windows port and launched from Athelas. You need your own copy of the Xbox game.",
  notesEs:
    "La versión de Xbox de Las Dos Torres (EA, 2002) reconstruida como port nativo de Windows y lanzada desde Athelas. Necesitas tu propia copia del juego de Xbox.",
};
