import type { Port } from "@/lib/ports/schema";

export const bottomlessBlockBarrage3ds: Port = {
  schema: "port",
  id: "bottomless-block-barrage-3ds",
  title: "Bottomless Block Barrage (3DS)",
  game: "Bottomless Block Barrage",
  developers: ["TricksterGuy"],
  publisher: "TricksterGuy",
  originalYear: 2017,
  portType: "source-port",
  genre: "puzzle",
  openSource: true,
  originalGameLicense: "proprietary",
  category: "homebrew",
  platforms: ["3ds"],
  status: "beta",
  release: { version: "0.2.0", date: "2017-09-11" },
  sources: ["https://github.com/TricksterGuy/bottomless-block-barrage"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Nintendo 3DS"],
  summary: "Bottomless Block Barrage is a 2017 homebrew puzzle game for the Nintendo 3DS, developed by TricksterGuy. Blocks fall into a bottomless playfield and the player must clear them before the stack overflows.",
  summaryEs: "Bottomless Block Barrage es un juego de puzles casero de 2017 para Nintendo 3DS, desarrollado por TricksterGuy. Los bloques caen en un campo sin fondo y el jugador debe eliminarlos antes de que la pila desborde.",  downloads: [
    {
      label: "3ds",
      url: "https://github.com/TricksterGuy/bottomless-block-barrage/releases/download/v0.2.0/bottomless-block-barrage.zip",
      size: "694 KB",
    },
  ],
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/TricksterGuy/bottomless-block-barrage/HEAD/screenshots/config_wip.png",
      alt: "Bottomless Block Barrage port screenshot",
      credit: "TricksterGuy/bottomless-block-barrage",
    },
    {
      src: "https://raw.githubusercontent.com/TricksterGuy/bottomless-block-barrage/HEAD/screenshots/endless_wip.png",
      alt: "Bottomless Block Barrage port screenshot",
      credit: "TricksterGuy/bottomless-block-barrage",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/bottomless-block-barrage.svg",
    alt: "Bottomless Block Barrage (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "Bottomless Block Barrage (Homebrew, 2017) running on Nintendo 3DS through source port. Latest release: v0.2.0. You need your own copy of the game.",
  notesEs: "Bottomless Block Barrage (Homebrew, 2017) en Nintendo 3DS mediante port de código. Última release: v0.2.0. Necesitas tu propia copia del juego.",
};
