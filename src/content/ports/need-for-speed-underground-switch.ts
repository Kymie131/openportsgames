import type { Port } from "@/lib/ports/schema";

export const needForSpeedUndergroundSwitch: Port = {
  schema: "port",
  id: "need-for-speed-underground-switch",
  title: "Need for Speed: Underground (Switch)",
  game: "Need for Speed: Underground",
  developers: ["antoxa2584x"],
  publisher: "EA Black Box",
  originalYear: 2003,
  portType: "runtime-port",
  genre: "racing",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["switch"],
  status: "beta",
  release: { version: "0.4.0", date: "2026-10-15" },
  sources: ["https://github.com/antoxa2584x/nfsu1-sw"],
  license: { spdx: "NOASSERTION", note: "license not declared in the repository" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Xbox"],
  downloads: [
    {
      label: "Switch",
      url: "https://github.com/antoxa2584x/nfsu1-sw/releases/download/v0.4.0/NFS.Underground.Xbox.recomp.0108c1f564c00000.nsp",
      size: "403 KB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Snaps/Need%20for%20Speed%20-%20Underground%20(USA).png",
      alt: "Need for Speed: Underground gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://upload.wikimedia.org/wikipedia/en/5/52/Need_for_Speed_Underground_cover.jpg",
    alt: "Need for Speed: Underground (box art)",
    credit: "Wikipedia",
  },
  summary: "Need for Speed: Underground is a 2003 racing video game and the seventh installment in the Need for Speed series following Hot Pursuit 2 (2002). It was developed by EA Black Box and published by Electronic Arts. Three different versions of the game were produced: one for consoles and Microsoft Windows, and another for the Game Boy Advance. An arcade version developed and published by Global VR came out two years later.",
  summaryEs: "Need for Speed: Underground es un videojuego de carreras desarrollado por EA Black Box y publicado por Electronic Arts en el 2003. Es parte de la saga de videojuegos Need for Speed y ha sido desarrollado por EA Black Box.",
  notes: "Need for Speed: Underground (EA Black Box, 2003) running on Nintendo Switch through runtime layer. Latest release: v0.4.0. You need your own copy of the game.",
  notesEs: "Need for Speed: Underground (EA Black Box, 2003) en Nintendo Switch mediante capa de ejecución. Última release: v0.4.0. Necesitas tu propia copia del juego.",
};
