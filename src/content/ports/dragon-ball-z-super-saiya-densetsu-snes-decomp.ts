import type { Port } from "@/lib/ports/schema";

export const dragonBallZSuperSaiyaDensetsuSnesDecomp: Port = {
  schema: "port",
  id: "dragon-ball-z-super-saiya-densetsu-snes-decomp",
  title: "Dragon Ball Z: Super Saiya Densetsu SNES Decomp",
  game: "Dragon Ball Z: Super Saiya Densetsu",
  developers: ["JackRushante"],
  publisher: "Bandai",
  originalYear: 1992,
  portType: "decompilation",
  genre: "rpg",
  openSource: true,
  originalGameLicense: "proprietary",
  platforms: ["android"],
  status: "alpha",
  release: { version: null, date: null },
  sources: ["https://github.com/JackRushante/DBZ-Super-Saiya-Densetsu-Rust"],
  license: { spdx: "GPL-3.0" },
  verified: false,
  sourceVerified: true,
  originalSystems: ["Super Nintendo"],
  summary: "Dragon Ball Z: Super Saiya Densetsu is a role-playing game published by Bandai in 1992.",
  summaryEs: "Dragon Ball Z: Super Saiya Densetsu es un videojuego de rol publicado por Bandai en 1992.",
  screenshots: [
    {
      src: "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Super_Nintendo_Entertainment_System/master/Named_Snaps/Dragon%20Ball%20Z%20-%20Super%20Saiya%20Densetsu%20(Japan).png",
      alt: "Dragon Ball Z: Super Saiya Densetsu gameplay",
      credit: "Libretro thumbnails",
    },
  ],
  cover: {
    src: "https://openportsgames.com/covers/generated/dragon-ball-z-super-saiya-densetsu.svg",
    alt: "Dragon Ball Z: Super Saiya Densetsu (generated cover)",
    credit: "OpenPortsGames",
  },
  notes: "Dragon Ball Z: Super Saiya Densetsu (Bandai, 1992) for Android (decompilation). Needs your own copy of the game.",
  notesEs: "Dragon Ball Z: Super Saiya Densetsu (Bandai, 1992) para Android (decompilación). Necesita tu propia copia del juego.",
};
