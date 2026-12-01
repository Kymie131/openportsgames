import type { Port } from "@/lib/ports/schema";

export const O21: Port = {
  schema: "port",
  id: "o21",
  title: "O21",
  game: "O21",
  developers: ["ForNeVeR"],
  publisher: "Unknown",
  originalYear: 1995,
  portType: "reimplementation",
  genre: "action-adventure",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["windows", "linux", "macos"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/ForNeVeR/O21"],
  license: { spdx: "MIT" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Arcade"],
  summary: "O21 is a 2014 Pakistani spy thriller film, directed by Jami, and Summer Nicks and produced by Zeba Bakhtiar and her son Azaan Sami Khan. It is the first spy action thriller movie from Pakistan.",
  summaryEs: "El término null, nulo o nil es a menudo utilizado en la computación para hacer referencia a la nada. Su significado y uso varía según el lenguaje de programación.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/ForNeVeR/O21/HEAD/docs/screenshot.png",
      alt: "O21 port screenshot",
      credit: "ForNeVeR/O21",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/o21.svg",
    alt: "O21 (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "FOSS remake of U95, an old submarine arcade game from 1995.",
  notesEs: "Remake libre de U95, un antiguo juego arcade de submarinos de 1995.",
};
