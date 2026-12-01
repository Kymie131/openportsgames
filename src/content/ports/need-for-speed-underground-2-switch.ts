import type { Port } from "@/lib/ports/schema";

export const needForSpeedUnderground2Switch: Port = {
  schema: "port",
  id: "need-for-speed-underground-2-switch",
  title: "Need for Speed: Underground 2 (Switch)",
  game: "Need for Speed: Underground 2",
  developers: ["antoxa2584x"],
  publisher: "EA Black Box",
  originalYear: 2004,
  portType: "runtime-port",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["switch"],
  status: "beta",
  release: { version: "0.5.13", date: "2026-10-18" },
  sources: ["https://github.com/antoxa2584x/nfsu2-sw"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Xbox"],
  downloads: [
    {
      label: "Switch",
      url: "https://github.com/antoxa2584x/nfsu2-sw/releases/download/v0.5.13/NFS.Underground.2.01a8302034850000.nsp",
      size: "403 KB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Need%20for%20Speed%20-%20Underground%202%20(USA).png",
      alt: "Need for Speed: Underground 2 gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/1/10/Nfsu2-win-cover.jpg",
    alt: "Need for Speed: Underground 2 (box art)",
    credit: "Wikipedia",
  },
  summary: "Need for Speed: Underground 2 is a 2004 racing video game developed by EA Black Box and published by Electronic Arts. It is the eighth installment in the Need for Speed series and the direct sequel to Need for Speed: Underground. It was developed for Windows, GameCube, PlayStation 2, and Xbox. Game Boy Advance and Nintendo DS versions were developed by Pocketeers. Another version for mobile phones was also developed by Ideaworks Game Studio. Like its predecessor, it was a commercial success, selling around 11 million copies worldwide and breaking sales records in the United Kingdom.",
  summaryEs: "Need for Speed: Underground 2 es un videojuego de carreras publicado por Electronic Arts y desarrollado por EA Black Box. Lanzado en 2004, es la secuela de Need for Speed: Underground, formando parte de la serie Need for Speed, disponible en Nintendo GameCube, PlayStation 2, Xbox, Nintendo DS, Game Boy Advance y Microsoft Windows.",
  notes: "Need for Speed: Underground 2 (EA Black Box, 2004) running on Nintendo Switch through runtime layer. Latest release: v0.5.13. You need your own copy of the game.",
  notesEs: "Need for Speed: Underground 2 (EA Black Box, 2004) en Nintendo Switch mediante capa de ejecución. Última release: v0.5.13. Necesitas tu propia copia del juego.",
};
